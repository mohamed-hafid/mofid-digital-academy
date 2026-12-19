function createDatabasePoolOptions(databaseUrlValue, ca) {
  const databaseUrl = new URL(databaseUrlValue);
  if (!["postgres:", "postgresql:"].includes(databaseUrl.protocol)) {
    throw new Error("DATABASE_URL must use the postgres or postgresql protocol.");
  }

  return {
    host: databaseUrl.hostname,
    port: Number(databaseUrl.port || 5432),
    database: decodeURIComponent(databaseUrl.pathname.slice(1)),
    user: decodeURIComponent(databaseUrl.username),
    password: decodeURIComponent(databaseUrl.password),
    ssl: {
      ca,
      rejectUnauthorized: true,
      servername: databaseUrl.hostname
    }
  };
}

module.exports = {
  createDatabasePoolOptions
};
