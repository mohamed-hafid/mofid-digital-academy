"use strict";

const pool = require("../db");

const requiredTables = [
  "users",
  "email_tokens",
  "lesson_progress",
  "saved_paths",
  "access_codes",
  "memberships",
  "learning_activity",
  "admin_audit_log"
];

function printList(items, emptyMessage) {
  if (items.length === 0) {
    console.log(`  ${emptyMessage}`);
    return;
  }
  for (const item of items) console.log(`  - ${item}`);
}

async function runPreflight() {
  try {
    console.log("فحص قاعدة بيانات MOFID DIGITAL ACADEMY (قراءة فقط)");

    const tableResult = await pool.query(
      `SELECT table_name
         FROM information_schema.tables
        WHERE table_schema = 'public'
          AND table_type = 'BASE TABLE'
        ORDER BY table_name`
    );
    const tables = tableResult.rows.map(row => row.table_name);
    const existingTables = new Set(tables);

    console.log("\nالجداول الموجودة في schema public:");
    printList(tables, "لا توجد جداول.");
    console.log(tables.length === 0
      ? "النتيجة: لا توجد جداول أساسية في public."
      : `النتيجة: توجد ${tables.length} جداول أساسية في public.`);

    const missingTables = requiredTables.filter(table => !existingTables.has(table));
    console.log("\nالجداول المطلوبة للمشروع:");
    printList(
      requiredTables.map(table => `${table}: ${existingTables.has(table) ? "موجود" : "غير موجود"}`),
      "لم يتم تحديد جداول مطلوبة."
    );
    if (missingTables.length > 0) {
      console.log(`الجداول المطلوبة غير الموجودة: ${missingTables.join(", ")}`);
    } else {
      console.log("جميع الجداول المطلوبة موجودة.");
    }

    let membershipColumns = [];
    if (existingTables.has("memberships")) {
      const columnsResult = await pool.query(
        `SELECT column_name, data_type, is_nullable
           FROM information_schema.columns
          WHERE table_schema = 'public'
            AND table_name = 'memberships'
          ORDER BY ordinal_position`
      );
      membershipColumns = columnsResult.rows;
      console.log("\nبنية جدول memberships:");
      if (membershipColumns.length === 0) {
        console.log("  تعذر العثور على أعمدة الجدول.");
      } else {
        for (const column of membershipColumns) {
          console.log(`  - ${column.column_name}: ${column.data_type}, nullable=${column.is_nullable}`);
        }
      }

      if (membershipColumns.some(column => column.column_name === "code_id")) {
        const duplicateResult = await pool.query(
          `SELECT COUNT(*)::int AS duplicate_code_groups,
                  COALESCE(SUM(membership_count), 0)::int AS duplicate_membership_rows
             FROM (
               SELECT code_id, COUNT(*) AS membership_count
                 FROM public.memberships
                WHERE code_id IS NOT NULL
                GROUP BY code_id
               HAVING COUNT(*) > 1
             ) AS duplicates`
        );
        const duplicateGroups = duplicateResult.rows[0].duplicate_code_groups;
        const duplicateRows = duplicateResult.rows[0].duplicate_membership_rows;
        console.log("\nتكرار code_id:");
        console.log(duplicateGroups === 0
          ? "  لا توجد عضويات مكررة لنفس الكود."
          : `  وُجدت ${duplicateGroups} مجموعات مكررة، تشمل ${duplicateRows} عضويات.`);
      } else {
        console.log("\nفحص تكرار code_id: لم يُنفذ لأن العمود غير موجود.");
      }
    } else {
      console.log("\nبنية جدول memberships: الجدول غير موجود؛ تم تخطي فحص الأعمدة والتكرارات.");
    }

    if (existingTables.has("http_sessions")) {
      const sessionColumnsResult = await pool.query(
        `SELECT column_name, data_type, is_nullable
           FROM information_schema.columns
          WHERE table_schema = 'public'
            AND table_name = 'http_sessions'
          ORDER BY ordinal_position`
      );
      const sessionCountResult = await pool.query(
        "SELECT COUNT(*)::int AS session_count FROM public.http_sessions"
      );
      const sessionColumns = sessionColumnsResult.rows;
      console.log("\nبنية جدول http_sessions:");
      for (const column of sessionColumns) {
        console.log(`  - ${column.column_name}: ${column.data_type}, nullable=${column.is_nullable}`);
      }
      console.log(`عدد جلسات التخزين الحالية: ${sessionCountResult.rows[0].session_count}`);
    } else {
      console.log("\nجدول http_sessions غير موجود؛ يجب تطبيق ترحيل إنشاء جدول الجلسات أولاً.");
    }

    const inspectedTables = ["access_codes", "memberships"].filter(table => existingTables.has(table));
    if (inspectedTables.length > 0) {
      const indexResult = await pool.query(
        `SELECT tablename, indexname, indexdef
           FROM pg_catalog.pg_indexes
          WHERE schemaname = 'public'
            AND tablename = ANY($1::text[])
          ORDER BY tablename, indexname`,
        [inspectedTables]
      );
      console.log("\nالفهارس على access_codes وmemberships:");
      if (indexResult.rows.length === 0) {
        console.log("  لا توجد فهارس لهذه الجداول.");
      } else {
        for (const index of indexResult.rows) {
          console.log(`  - ${index.tablename}.${index.indexname}: ${index.indexdef}`);
        }
      }

      const triggerResult = await pool.query(
        `SELECT rel.relname AS table_name,
                trg.tgname AS trigger_name,
                trg.tgenabled AS enabled_state,
                pg_catalog.pg_get_triggerdef(trg.oid) AS definition
           FROM pg_catalog.pg_trigger AS trg
           JOIN pg_catalog.pg_class AS rel ON rel.oid = trg.tgrelid
           JOIN pg_catalog.pg_namespace AS ns ON ns.oid = rel.relnamespace
          WHERE ns.nspname = 'public'
            AND rel.relname = ANY($1::text[])
            AND NOT trg.tgisinternal
          ORDER BY rel.relname, trg.tgname`,
        [inspectedTables]
      );
      console.log("\nالمشغّلات على access_codes وmemberships:");
      if (triggerResult.rows.length === 0) {
        console.log("  لا توجد مشغّلات لهذه الجداول.");
      } else {
        for (const trigger of triggerResult.rows) {
          console.log(
            `  - ${trigger.table_name}.${trigger.trigger_name} ` +
            `(enabled=${trigger.enabled_state}): ${trigger.definition}`
          );
        }
      }
    } else {
      console.log("\nفحص الفهارس والمشغّلات: جدولا access_codes وmemberships غير موجودين.");
    }

    console.log("\nانتهى الفحص. لم تُنفّذ أي تغييرات على قاعدة البيانات.");
  } catch (error) {
    console.error("\nتعذر إكمال فحص قاعدة البيانات.");
    if (error && error.code) console.error(`رمز الخطأ: ${error.code}`);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

runPreflight().catch(error => {
  console.error("تعذر إغلاق اتصال الفحص.");
  if (error && error.code) console.error(`رمز الخطأ: ${error.code}`);
  process.exitCode = 1;
});
