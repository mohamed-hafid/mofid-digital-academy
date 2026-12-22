const copy = {
  en: {
    skip: "Skip to content", navPaths: "Learning paths", navProjects: "Projects", navAbout: "About",
    navDashboard: "My learning", navPricing: "Membership", navContact: "Contact", languageLabel: "Choose language",
    navAccount: "Sign in", navAccountAuthenticated: "Account",
    account: {
      title: "Your learner account", intro: "Sign in to sync your progress across devices and manage learning-path access.",
      signIn: "Sign in", createAccount: "Create account", forgotPassword: "Forgot password?",
      sendReset: "Send reset link", resendVerification: "Resend verification email",
      backToSignIn: "Back to sign in", signOut: "Sign out", email: "Email address",
      password: "Password", confirmPassword: "Confirm password", passwordHint: "Use 12 to 128 characters.",
      submitSignIn: "Sign in", submitRegister: "Create account", submitReset: "Set new password",
      checkEmail: "If this address can be registered, a verification link will be sent. Check your inbox.",
      emailVerified: "Your email is verified. Sign in to continue.",
      resetSent: "If a verified account exists, a password-reset link will be sent.",
      resetDone: "Password updated. Sign in with your new password.",
      verifyLinkInvalid: "This verification link is invalid or expired. Request a new one.",
      resetLinkInvalid: "This password-reset link is invalid or expired. Request another link.",
      resetWelcome: "Choose a new password. The reset link can only be used once.",
      serviceUnavailable: "Account services are unavailable. Open this site through the configured academy server.",
      loading: "Loading account information…", signInRequired: "Sign in to view your learner dashboard.",
      emailVerifiedLabel: "Email verified", activeAccess: "Learning-path access is active for this account.",
      noAccess: "Enter an access code supplied by the academy owner to unlock premium lessons.",
      redeemTitle: "Activate a learning-path code", redeemHelp: "Codes are linked to your account, not to this device.",
      accessCode: "Access code", redeem: "Activate code", codeActivated: "Access activated for this account.",
      alreadyHasAccess: "This account already has active access.", codeInvalid: "This access code is not valid.",
      codeUsed: "This access code has already been activated.", codeRevoked: "This access code has been cancelled.",
      lockedAction: "Sign in or enter an access code", accessBadge: "Premium access active",
      completionSaved: "Progress is saved to your learner account.", guestProgress: "Guest progress is stored only in this browser.",
      activityStarted: "Started lesson", activityCompleted: "Completed lesson", activitySaved: "Saved a learning path",
      activityRemoved: "Removed a saved path", activityGranted: "Learning-path access granted",
      activityRevoked: "Learning-path access stopped", lesson: "Lesson", path: "Path",
      noActivity: "No recent learning activity yet.",
      lastLesson: "Last lesson reached",
      inProgress: "In progress",
      errors: {
        EMAIL_INVALID: "Enter a valid email address.", PASSWORD_INVALID: "Use a password between 12 and 128 characters.",
        INVALID_CREDENTIALS: "Email or password is incorrect.", EMAIL_UNVERIFIED: "Verify your email before signing in.",
        CREDENTIALS_INVALID: "Enter a valid email and password.",
        TOKEN_INVALID: "This link is invalid or expired.", CODE_INVALID: "This access code is not valid.",
        CODE_ALREADY_USED: "This access code has already been activated.", CODE_REVOKED: "This access code has been cancelled.",
        ACCESS_ALREADY_ACTIVE: "This account already has active access.", LESSON_LOCKED: "An active learning-path access code is required.",
        CODE_COUNT_INVALID: "Create between 1 and 25 access codes at a time.", CODE_NOT_FOUND: "Access code not found.",
        CODE_NOT_REVOCABLE: "Only a new, unused access code can be cancelled.",
        LEARNER_INVALID: "Select a valid learner.", LEARNER_NOT_FOUND: "Learner not found.",
        ACCESS_STATE_INVALID: "Choose whether access should be active.",
        ADMIN_REQUIRED: "Administrator access is required.", AUTH_REQUIRED: "Sign in to continue.",
        RATE_LIMITED: "Too many attempts. Try again later.", EMAIL_DELIVERY_FAILED: "The email could not be sent. Check SMTP configuration and try again.",
        CSRF_INVALID: "Refresh the page and try again.", INTERNAL_ERROR: "The request could not be completed.",
        MEMBERSHIP_NOT_FOUND: "This learner does not currently have access to stop."
      }
    },
    admin: {
      title: "Academy administration", intro: "Manage single-use access codes and learner access. Full codes are shown only once.",
      createCodes: "Create access codes", codeCount: "Number of codes", generate: "Generate codes",
      generatedTitle: "Copy these codes now", generatedHelp: "The server stores only code hashes. This list will not be available again after you leave.",
      copyCodes: "Copy codes", codeList: "Access-code status", codePrefix: "Code", status: "Status",
      created: "Created", activated: "Activated", activatedBy: "Linked learner", new: "New",
      used: "Activated", revoked: "Cancelled", active: "Active", noAccess: "No active access", revoke: "Cancel unused code",
      searchTitle: "Find learners", searchPlaceholder: "Search by email", search: "Search",
      noLearners: "No learners found.", learnerProgress: "Completed lessons", lastActivity: "Last activity",
      access: "Learning-path access", grant: "Grant access", stop: "Stop access",
      selectedLearner: "Learner details", selectLearner: "Select a learner to view progress and recent activity.",
      verified: "Verified", unverified: "Not verified", emptyCodes: "No access codes have been created.",
      copySuccess: "Codes copied.", accessUpdated: "Learner access updated.", codeRevoked: "Unused code cancelled.",
      codeCreatedNotice: "Access codes generated. Copy and save them now.",
      copyFailure: "Clipboard access is unavailable. Select the generated codes and copy them manually."
    },
    footerTagline: "Learn AI. Apply it. Build real skills.", prototypeTag: "Learning prototype",
    footerExplore: "Explore", footerCourse: "Free course", footerAcademy: "Academy", footerHelp: "Help",
    footerFaq: "FAQs", footerLegal: "© 2025 MOFID Digital Academy. Educational prototype.",
    footerNote: "No payment processing · Demonstration data only",
    heroEyebrow: "PRACTICAL AI LEARNING · BUILT FOR EVERYDAY WORK",
    heroTitle: "Master AI for <span>Real-World Productivity</span>",
    heroLead: "Learn practical AI skills through structured lessons, real-world examples, and hands-on exercises.",
    explorePaths: "Explore Learning Paths", startFree: "Start Learning Free",
    heroNote: "A clear first step, with practical skills you can use right away.",
    dashboardLabel: "YOUR LEARNING SPACE", previewTitle: "AI Foundations",
    previewSubtitle: "Start with the essential ideas. Practice as you learn.",
    previewProgress: "YOUR PROGRESS", previewLessons: ["What is AI?", "Generative AI, explained", "Prompting with purpose"],
    previewContinue: "Continue learning", freeLabel: "FREE TO START", previewPercent: "25%",
    metrics: ["5 practical paths", "8 guided lessons", "Learn at your pace"],
    pathKicker: "CHOOSE A DIRECTION", pathsTitle: "Learning paths for work that matters",
    pathsIntro: "Build useful AI habits one focused skill at a time. Every path combines approachable lessons with real-life practice.",
    allPaths: "View all learning paths", pathCourses: "guided topics", pathLevel: "Beginner friendly",
    courseKicker: "START WITH THE ESSENTIALS", courseTitle: "Your first practical AI course",
    courseDescription: "A guided introduction to artificial intelligence, generative tools, and responsible everyday use.",
    free: "Free", beginner: "Beginner", lessons: "8 lessons", courseLength: "About 75 minutes",
    openCourse: "Explore free course", included: "Included in AI Foundations",
    whyKicker: "MADE FOR REAL LEARNING", whyTitle: "Clarity before complexity",
    whyIntro: "Build confidence through structured learning—not a collection of disconnected videos.",
    benefits: [
      ["01", "Learn in a clear sequence", "Move from core concepts to practical, repeatable workflows."],
      ["02", "Practice as you go", "Short exercises help you turn ideas into skills you can apply."],
      ["03", "Keep a sense of progress", "See your learning path, completed lessons, and next step in one place."],
      ["04", "Use AI thoughtfully", "Understand limitations, verify outputs, and stay in control of your work."]
    ],
    freeKicker: "A FIRST STEP, ON US", freeTitle: "Try the first two lessons",
    freeIntro: "Explore AI Foundations at no cost. Lessons one and two are open; the remaining lessons are clearly marked as prototype previews.",
    practicalKicker: "LEARN BY MAKING", practicalTitle: "Small projects. Useful outcomes.",
    practicalIntro: "Practice with realistic tasks that connect AI concepts to everyday work.",
    projectsLink: "Explore practical projects",
    testimonial: "“I finally understood where AI fits in my work—and where I still need to use my judgment.”",
    testimonialLabel: "Illustrative learner quote · fictional demo",
    faqKicker: "GOOD TO KNOW", faqTitle: "Questions, answered",
    faqs: [
      ["Is this an actual school or accredited program?", "MOFID Digital Academy is an educational platform prototype. It does not claim accreditation, official certification, partnerships, or instructors."],
      ["Do I need AI experience to start?", "No. The initial paths are designed for beginners and explain concepts in plain language."],
      ["Are the videos hosted by MOFID?", "No. The course may embed a publicly available YouTube video. The creator and original source are credited, and the creator does not endorse this prototype."],
      ["Can I purchase a membership?", "No. Pricing is illustrative only. Membership links lead to a demonstration page; there is no payment processing."],
      ["Can I learn in French?", "Yes. Use the language control to switch between English and French. The interface structure is prepared for future Arabic right-to-left support."]
    ],
    pathsEyebrow: "PRACTICAL SKILLS, ORGANIZED",
    pathsHeading: "Explore the AI & Productivity institute",
    pathsLead: "Five beginner-friendly paths turn a broad topic into a set of learnable skills and real-world practice.",
    pathObjective: "What you'll explore", pathStart: "View path", pathInclude: "Path overview",
    coursePageTitle: "AI Foundations: your first practical course",
    coursePageIntro: "Understand the essentials of AI, try a public learning resource, and make thoughtful choices as you practice.",
    courseObjectives: "Learning objectives",
    objectives: ["Explain AI and generative AI in plain language.", "Recognize common strengths and limitations of AI tools.", "Choose an appropriate tool for a simple task.", "Review AI-generated information before relying on it."],
    lessonNavigation: "Course lessons", progressLabel: "Course progress", lessonLabel: "Lesson",
    freeAccess: "Free lesson", premiumPreview: "Premium path preview", lockedTitle: "This lesson is part of the premium learning path.",
    lockedDescription: "This lesson is a preview. Sign in and enter an access code supplied by the academy owner to unlock its learning materials.",
    viewMembership: "View Membership Options", prototypeOnly: "Prototype only · No payment details are collected.",
    videoFallback: "External educational video", videoSource: "Watch on YouTube",
    videoLanguageLabel: "VIDEO LANGUAGE", videoEnglish: "English", videoArabic: "العربية",
    videoUnavailable: "A suitable Arabic-language video has not been identified for this lesson yet.",
    videoBy: "Video by", youtubeSource: "YouTube source", videoSafety: "Third-party video, embedded from YouTube. The creator does not endorse MOFID Digital Academy.",
    videoCredit: "Video credit: CrashCourse — “What Is Artificial Intelligence? Crash Course AI #1”.",
    endorsement: "Embedded from YouTube. The creator is not affiliated with or endorsing MOFID Digital Academy.",
    notesTitle: "Lesson notes", notesIntro: "Keep these ideas in mind as you explore this lesson.",
    exerciseTitle: "Try it yourself", exercisePrompt: "Pick one everyday task. Write down what you want to achieve, what context an AI tool would need, and how you would check its output.",
    markComplete: "Mark lesson complete", completed: "Lesson completed", completionTitle: "Your course completion",
    completionText: "This guided course contains eight lessons. Sign in to save progress across devices; premium lessons require active account access.",
    lockedNote: "Part of the premium learning path", lessonDescriptions: [
      "A beginner-friendly introduction to what artificial intelligence means.",
      "Explore how generative AI creates new text, images, and other outputs.",
      "Learn how to give an AI tool clear context and a useful task.",
      "Notice uncertainty, missing context, and common limitations.",
      "Practice checking claims and finding trustworthy sources.",
      "Use AI responsibly while protecting privacy and personal information.",
      "Choose tools based on the task, your needs, and their limitations.",
      "Bring the course ideas together in a practical everyday workflow."
    ],
    lessonNotes: [
      "AI is a broad term for computer systems performing tasks associated with human intelligence. Different systems are built for different tasks; they do not all think or learn in the same way.",
      "Generative AI produces new outputs based on patterns learned from examples. Fluent output is not proof that an answer is accurate or understood."
    ],
    dashEyebrow: "YOUR LEARNING SPACE", dashTitle: "Welcome back, learner.",
    dashIntro: "A little practice at a time adds up. Pick up where you left off or explore a new path.",
    statCompleted: "Lessons completed", statPaths: "Paths in progress", statSaved: "Saved for later",
    yourPaths: "Your learning paths", nextLesson: "Next recommended lesson",
    continue: "Continue learning", activityTitle: "Recent activity", savedTitle: "Saved courses",
    activityItems: ["Started AI Foundations", "Explored the learning paths", "Saved AI for Office Productivity"],
    activityWhen: ["Today", "Yesterday", "3 days ago"], savedRemove: "Remove",
    noSaved: "Save a course from the learning paths page to see it here.",
    projectsHeading: "Practical projects", projectsLead: "Use AI as a tool—not a shortcut. Every project includes a clear objective, steps, skills, and a checklist.",
    objective: "Objective", instructions: "Instructions", skills: "Skills involved", checklist: "Completion checklist",
    projectCards: [
      { title: "Create a professional document", objective: "Turn a rough brief into a clear, polished one-page document with AI assistance.", instructions: ["Define the audience and purpose.", "Ask an AI tool for a first outline using non-sensitive context.", "Review every claim, revise the tone, and format the final draft."], skills: ["Prompt design", "Editing", "Verification"], checks: ["I have a clear audience and goal.", "I checked facts and revised the output.", "The final document sounds like me."] },
      { title: "Build a content calendar", objective: "Organize a month of useful content ideas around a real audience and goal.", instructions: ["Choose a topic, audience, and publishing rhythm.", "Generate and sort a range of topic ideas.", "Review for accuracy, variety, and a realistic schedule."], skills: ["Brainstorming", "Planning", "Evaluation"], checks: ["The audience and goal are defined.", "Ideas are grouped into a useful calendar.", "The plan is realistic and reviewed."] },
      { title: "Organize a research workflow", objective: "Create a repeatable process for gathering, summarizing, and checking information.", instructions: ["Write a focused research question.", "Use AI to help organize notes from sources you can access.", "Trace key claims to original sources and record uncertainties."], skills: ["Research", "Summarization", "Source checking"], checks: ["The research question is focused.", "Key claims link to their original sources.", "Uncertainties and gaps are recorded."] },
      { title: "Design a productivity workflow", objective: "Map a repetitive task and decide where AI can help without removing human review.", instructions: ["Break a weekly task into clear steps.", "Identify one low-risk step AI could assist with.", "Add a human review step and note information to keep private."], skills: ["Workflow mapping", "Responsible use", "Planning"], checks: ["The workflow has clear steps.", "A human review point is included.", "Sensitive data is kept out of prompts."] }
    ],
    pricingEyebrow: "TRANSPARENT BY DESIGN", pricingHeading: "A learning model for every starting point",
    pricingIntro: "These example plans explain possible access levels. All prices are illustrative—not real offers.",
    illustrative: "Illustrative price · Not an offer", perMonth: "/ month (example)",
    pricingPlans: [
      { name: "Free Learning", price: "$0", description: "Explore introductory lessons and start building your AI confidence.", features: ["Open access to selected lessons", "Introductory learning resources", "Sample projects and exercises"] },
      { name: "Individual Learning Path", price: "$9", description: "A hypothetical way to access one complete, focused learning path.", features: ["One complete learning path", "Guided practice and lesson notes", "Progress tracking in your dashboard"] },
      { name: "Full Academy Access", price: "$19", description: "A hypothetical all-access option for the full initial AI institute.", features: ["All AI & Productivity paths", "All lessons and project guides", "Saved courses and learning dashboard"] }
    ],
    choosePlan: "Explore this demo plan", priceDisclaimer: "Prototype notice: no subscriptions are available here. Prices are examples only. This page does not collect payment details or process transactions.",
    aboutEyebrow: "A PRACTICAL LEARNING PLATFORM", aboutHeading: "Make learning easier to navigate",
    aboutParagraphs: ["MOFID Digital Academy is a digital learning platform concept designed to organize practical digital education and make learning accessible through structured learning paths, exercises, and curated educational resources.", "The initial institute focuses exclusively on AI & Productivity for beginners, students, and professionals. Our aim is to help learners connect foundational understanding to tasks they can practice in everyday life.", "The platform is designed to grow. Future institutes could include Web Development, Digital Marketing, Data Analysis, Design, Languages, and Digital Office Skills—without changing the core learning experience."],
    futureInstitutes: "Potential future institutes", aboutPrinciples: ["Clear learning paths", "Practice-first lessons", "Responsible technology use", "Accessible, flexible learning"],
    contactEyebrow: "WE'D LIKE TO HEAR FROM YOU", contactHeading: "Contact the academy",
    contactIntro: "Share a question or feedback about this educational prototype. This form provides simulated feedback only.",
    contactEmailTitle: "Email", contactEmailText: "A demo contact address is shown for interface purposes only.",
    formName: "Your name (optional)", formEmail: "Email address", formSubject: "Subject", formMessage: "Message",
    formSubmit: "Preview message", formPrivacy: "Prototype form only. No message is sent, stored, or shared.",
    formSuccess: "Demo feedback received in this preview. Nothing was sent or stored.",
    routeNotFound: "We couldn't find that page.", backHome: "Back to home",
    faqAnchor: "Frequently asked questions", enrollment: "Enrolled",
    continueCourse: "Continue course", saveCourse: "Save course", savedCourse: "Saved",
    removeSaved: "Course removed from your saved list.", courseSaved: "Course saved for later.",
    lessonCompleteToast: "Nice work—your lesson progress is updated.", alreadyComplete: "This lesson is already marked complete.",
    lockedToast: "Enter an access code to unlock this lesson.", demoMembership: "Membership is a prototype only. No payments are processed.",
    membershipPitch: "Explore illustrative access options. No purchase is available in this prototype.",
    nextAfter: "Up next", dashboardProgress: "Progress",
    pathTopics: "topics", pathDescriptions: [
      "Build a clear foundation in AI, generative systems, their limitations, and the tools people use.",
      "Apply AI thoughtfully to writing, research, documents, planning, and repeatable work.",
      "Turn early ideas into useful content plans and a more organized creative workflow.",
      "Explore responsible, practical ways AI could support small-business operations.",
      "Develop careful research habits, summarize information, interpret data, and verify claims."
    ],
    pathTopicsList: [
      ["What is AI?", "Understanding Generative AI", "AI limitations and responsible use", "Understanding AI tools"],
      ["Writing and organizing information", "Research assistance", "Document preparation", "AI-assisted planning", "Productivity workflows"],
      ["Content brainstorming", "Content planning", "Writing assistance", "Creative workflow organization"],
      ["Customer communication examples", "Business content planning", "Workflow organization", "AI-assisted administrative tasks"],
      ["Research techniques", "Summarizing information", "Data interpretation", "Verifying AI-generated information"]
    ],
    pathName: ["AI Foundations", "AI for Office Productivity", "AI for Content Creation", "AI for Small Business Workflows", "AI Research & Data"],
    pathIcons: ["✧", "▤", "✎", "↗", "⌕"],
    pathCounts: ["4 topics", "5 topics", "4 topics", "4 topics", "4 topics"],
    completionRate: "complete", courseName: "AI Foundations: Your First Practical AI Course",
    pathFeature: "AI & PRODUCTIVITY · FOUNDATIONS", demoTestimonial: "A clearer way to start learning AI.",
    detailPathIntro: "A beginner-friendly path that builds from the basics toward practical, responsible tool use.",
    pathObjectives: "By the end of this path, you will be able to explain key concepts, recognize limitations, choose appropriate tools, and verify outputs.",
    freeBadge: "2 free lessons", courseProgressText: "lessons complete",
    tabNotes: "Notes", tabExercise: "Exercise", tabObjectives: "Objectives",
    notesForFree: "These notes summarize the selected lesson. Use them as a prompt for your own thinking—not as a substitute for checking reliable sources.",
    lockedPrompt: "Unlocking is not available in this prototype. The membership page is an informational demo."
  },
  fr: {
    skip: "Aller au contenu", navPaths: "Parcours", navProjects: "Projets", navAbout: "À propos",
    navDashboard: "Mon espace", navPricing: "Adhésion", navContact: "Contact", languageLabel: "Choisir la langue",
    navAccount: "Connexion", navAccountAuthenticated: "Compte",
    account: {
      title: "Votre compte apprenant", intro: "Connectez-vous pour synchroniser votre progression et gérer l'accès aux parcours.",
      signIn: "Se connecter", createAccount: "Créer un compte", forgotPassword: "Mot de passe oublié ?",
      sendReset: "Envoyer le lien", resendVerification: "Renvoyer l'e-mail de vérification",
      backToSignIn: "Retour à la connexion", signOut: "Se déconnecter", email: "Adresse e-mail",
      password: "Mot de passe", confirmPassword: "Confirmer le mot de passe", passwordHint: "Utilisez entre 12 et 128 caractères.",
      submitSignIn: "Se connecter", submitRegister: "Créer le compte", submitReset: "Définir le nouveau mot de passe",
      checkEmail: "Si cette adresse peut être inscrite, un lien de vérification sera envoyé. Vérifiez votre boîte de réception.",
      emailVerified: "Votre adresse e-mail est vérifiée. Connectez-vous pour continuer.",
      resetSent: "Si un compte vérifié existe, un lien de réinitialisation sera envoyé.",
      resetDone: "Mot de passe modifié. Connectez-vous avec le nouveau mot de passe.",
      verifyLinkInvalid: "Ce lien de vérification est invalide ou expiré. Demandez-en un nouveau.",
      resetLinkInvalid: "Ce lien de réinitialisation est invalide ou expiré. Demandez-en un autre.",
      resetWelcome: "Choisissez un nouveau mot de passe. Le lien ne peut être utilisé qu'une fois.",
      serviceUnavailable: "Les services de compte sont indisponibles. Ouvrez le site via le serveur configuré.",
      loading: "Chargement des informations du compte…", signInRequired: "Connectez-vous pour consulter votre espace apprenant.",
      emailVerifiedLabel: "Adresse vérifiée", activeAccess: "L'accès au parcours est actif pour ce compte.",
      noAccess: "Saisissez un code fourni par le propriétaire de l'académie pour débloquer les leçons premium.",
      redeemTitle: "Activer un code de parcours", redeemHelp: "Le code est lié à votre compte, pas à cet appareil.",
      accessCode: "Code d'accès", redeem: "Activer le code", codeActivated: "L'accès est activé pour ce compte.",
      alreadyHasAccess: "Ce compte dispose déjà d'un accès actif.", codeInvalid: "Ce code d'accès est invalide.",
      codeUsed: "Ce code d'accès a déjà été activé.", codeRevoked: "Ce code d'accès a été annulé.",
      lockedAction: "Se connecter ou saisir un code", accessBadge: "Accès premium actif",
      completionSaved: "Votre progression est enregistrée dans votre compte.", guestProgress: "La progression invitée est enregistrée dans ce navigateur uniquement.",
      activityStarted: "Leçon commencée", activityCompleted: "Leçon terminée", activitySaved: "Parcours enregistré",
      activityRemoved: "Parcours retiré des favoris", activityGranted: "Accès au parcours accordé",
      activityRevoked: "Accès au parcours suspendu", lesson: "Leçon", path: "Parcours",
      noActivity: "Aucune activité d'apprentissage récente.",
      lastLesson: "Dernière leçon suivie",
      inProgress: "En cours",
      errors: {
        EMAIL_INVALID: "Saisissez une adresse e-mail valide.", PASSWORD_INVALID: "Utilisez un mot de passe de 12 à 128 caractères.",
        INVALID_CREDENTIALS: "Adresse e-mail ou mot de passe incorrect.", EMAIL_UNVERIFIED: "Vérifiez votre adresse e-mail avant de vous connecter.",
        CREDENTIALS_INVALID: "Saisissez une adresse e-mail et un mot de passe valides.",
        TOKEN_INVALID: "Ce lien est invalide ou expiré.", CODE_INVALID: "Ce code d'accès est invalide.",
        CODE_ALREADY_USED: "Ce code d'accès a déjà été activé.", CODE_REVOKED: "Ce code d'accès a été annulé.",
        ACCESS_ALREADY_ACTIVE: "Ce compte dispose déjà d'un accès actif.", LESSON_LOCKED: "Un code d'accès actif est nécessaire.",
        CODE_COUNT_INVALID: "Créez entre 1 et 25 codes d'accès à la fois.", CODE_NOT_FOUND: "Code d'accès introuvable.",
        CODE_NOT_REVOCABLE: "Seul un code nouveau et inutilisé peut être annulé.",
        LEARNER_INVALID: "Sélectionnez un apprenant valide.", LEARNER_NOT_FOUND: "Apprenant introuvable.",
        ACCESS_STATE_INVALID: "Choisissez si l'accès doit être actif.",
        ADMIN_REQUIRED: "L'accès administrateur est requis.", AUTH_REQUIRED: "Connectez-vous pour continuer.",
        RATE_LIMITED: "Trop de tentatives. Réessayez plus tard.", EMAIL_DELIVERY_FAILED: "L'e-mail n'a pas pu être envoyé. Vérifiez la configuration SMTP.",
        CSRF_INVALID: "Actualisez la page puis réessayez.", INTERNAL_ERROR: "La demande n'a pas pu aboutir.",
        MEMBERSHIP_NOT_FOUND: "Cet apprenant ne dispose actuellement d'aucun accès à suspendre."
      }
    },
    admin: {
      title: "Administration de l'académie", intro: "Gérez les codes à usage unique et l'accès des apprenants. Le code complet n'est affiché qu'une fois.",
      createCodes: "Créer des codes d'accès", codeCount: "Nombre de codes", generate: "Générer les codes",
      generatedTitle: "Copiez ces codes maintenant", generatedHelp: "Le serveur ne conserve que les empreintes des codes. Ils ne seront plus affichés après votre départ.",
      copyCodes: "Copier les codes", codeList: "État des codes", codePrefix: "Code", status: "État",
      created: "Créé", activated: "Activé", activatedBy: "Compte associé", new: "Nouveau",
      used: "Activé", revoked: "Annulé", active: "Actif", noAccess: "Aucun accès actif", revoke: "Annuler le code inutilisé",
      searchTitle: "Rechercher des apprenants", searchPlaceholder: "Rechercher par e-mail", search: "Rechercher",
      noLearners: "Aucun apprenant trouvé.", learnerProgress: "Leçons terminées", lastActivity: "Dernière activité",
      access: "Accès au parcours", grant: "Accorder l'accès", stop: "Suspendre l'accès",
      selectedLearner: "Détails de l'apprenant", selectLearner: "Sélectionnez un apprenant pour consulter sa progression et son activité.",
      verified: "Vérifié", unverified: "Non vérifié", emptyCodes: "Aucun code d'accès n'a été créé.",
      copySuccess: "Codes copiés.", accessUpdated: "Accès de l'apprenant mis à jour.", codeRevoked: "Code inutilisé annulé.",
      codeCreatedNotice: "Codes générés. Copiez-les et conservez-les maintenant.",
      copyFailure: "Le presse-papiers est indisponible. Sélectionnez les codes affichés et copiez-les manuellement."
    },
    footerTagline: "Apprendre l'IA. La mettre en pratique. Développer de vraies compétences.", prototypeTag: "Prototype pédagogique",
    footerExplore: "Explorer", footerCourse: "Cours gratuit", footerAcademy: "Académie", footerHelp: "Aide",
    footerFaq: "FAQ", footerLegal: "© 2025 MOFID Digital Academy. Prototype pédagogique.",
    footerNote: "Aucun paiement · Données de démonstration uniquement",
    heroEyebrow: "APPRENDRE L'IA EN PRATIQUE · POUR LE QUOTIDIEN",
    heroTitle: "Maîtrisez l'IA pour <span>gagner en efficacité</span>",
    heroLead: "Apprenez des compétences pratiques en IA grâce à des leçons structurées, des exemples concrets et des exercices.",
    explorePaths: "Découvrir les parcours", startFree: "Commencer gratuitement",
    heroNote: "Un premier pas clair, avec des compétences concrètes à appliquer dès maintenant.",
    dashboardLabel: "VOTRE ESPACE D'APPRENTISSAGE", previewTitle: "Les fondamentaux de l'IA",
    previewSubtitle: "Commencez par l'essentiel. Pratiquez en apprenant.",
    previewProgress: "VOTRE PROGRESSION", previewLessons: ["Qu'est-ce que l'IA ?", "L'IA générative", "Rédiger de bonnes consignes"],
    previewContinue: "Continuer", freeLabel: "GRATUIT POUR COMMENCER", previewPercent: "25%",
    metrics: ["5 parcours pratiques", "8 leçons guidées", "À votre rythme"],
    pathKicker: "CHOISIR UNE DIRECTION", pathsTitle: "Des parcours pour des compétences utiles",
    pathsIntro: "Développez des habitudes utiles en IA, une compétence à la fois. Chaque parcours associe des leçons accessibles à la pratique.",
    allPaths: "Voir tous les parcours", pathCourses: "thèmes guidés", pathLevel: "Accessible aux débutants",
    courseKicker: "COMMENCER PAR L'ESSENTIEL", courseTitle: "Votre premier cours pratique sur l'IA",
    courseDescription: "Une introduction guidée à l'intelligence artificielle, aux outils génératifs et à leur usage responsable au quotidien.",
    free: "Gratuit", beginner: "Débutant", lessons: "8 leçons", courseLength: "Environ 75 minutes",
    openCourse: "Découvrir le cours gratuit", included: "Inclus dans les fondamentaux de l'IA",
    whyKicker: "APPRENDRE POUR DE VRAI", whyTitle: "La clarté avant la complexité",
    whyIntro: "Prenez confiance grâce à un parcours structuré, pas à une collection de vidéos sans lien.",
    benefits: [
      ["01", "Apprendre dans le bon ordre", "Passez des notions de base aux méthodes pratiques et reproductibles."],
      ["02", "Pratiquer au fil des leçons", "De courts exercices transforment les idées en compétences concrètes."],
      ["03", "Suivre sa progression", "Retrouvez votre parcours, vos leçons terminées et la prochaine étape."],
      ["04", "Utiliser l'IA avec discernement", "Comprenez ses limites, vérifiez ses résultats et gardez la maîtrise."]
    ],
    freeKicker: "UN PREMIER PAS GRATUIT", freeTitle: "Essayez les deux premières leçons",
    freeIntro: "Découvrez les fondamentaux de l'IA gratuitement. Les deux premières leçons sont ouvertes ; les suivantes sont signalées comme aperçus du prototype.",
    practicalKicker: "APPRENDRE EN CRÉANT", practicalTitle: "De petits projets, des résultats utiles",
    practicalIntro: "Mettez en pratique les concepts de l'IA dans des tâches concrètes du quotidien.",
    projectsLink: "Découvrir les projets pratiques",
    testimonial: "« Je comprends enfin comment intégrer l'IA dans mon travail, et pourquoi mon jugement reste essentiel. »",
    testimonialLabel: "Citation illustrative · personnage fictif de démonstration",
    faqKicker: "À SAVOIR", faqTitle: "Questions fréquentes",
    faqs: [
      ["S'agit-il d'une école ou d'un programme accrédité ?", "MOFID Digital Academy est un prototype de plateforme pédagogique. Il ne revendique ni accréditation, ni certification officielle, ni partenariat, ni formateur."],
      ["Faut-il déjà connaître l'IA ?", "Non. Les parcours initiaux s'adressent aux débutants et expliquent les notions simplement."],
      ["Les vidéos sont-elles hébergées par MOFID ?", "Non. Le cours peut intégrer une vidéo YouTube publique. Le créateur et la source sont mentionnés ; le créateur n'approuve pas ce prototype."],
      ["Puis-je souscrire une adhésion ?", "Non. Les tarifs sont donnés à titre d'exemple. Les liens mènent à une page de démonstration ; aucun paiement n'est traité."],
      ["Puis-je apprendre en français ?", "Oui. Utilisez le sélecteur de langue pour passer du français à l'anglais. La structure est prête à prendre en charge l'arabe RTL ultérieurement."]
    ],
    pathsEyebrow: "DES COMPÉTENCES BIEN ORGANISÉES",
    pathsHeading: "Découvrez l'institut IA et productivité",
    pathsLead: "Cinq parcours accessibles aux débutants transforment un vaste sujet en compétences à acquérir et à mettre en pratique.",
    pathObjective: "Au programme", pathStart: "Voir le parcours", pathInclude: "Présentation du parcours",
    coursePageTitle: "Les fondamentaux de l'IA : votre premier cours pratique",
    coursePageIntro: "Comprenez les notions essentielles, découvrez une ressource publique et apprenez à utiliser l'IA avec discernement.",
    courseObjectives: "Objectifs pédagogiques",
    objectives: ["Expliquer simplement l'IA et l'IA générative.", "Reconnaître les forces et les limites courantes des outils d'IA.", "Choisir un outil adapté à une tâche simple.", "Vérifier les informations générées par l'IA avant de s'y fier."],
    lessonNavigation: "Leçons du cours", progressLabel: "Progression du cours", lessonLabel: "Leçon",
    freeAccess: "Leçon gratuite", premiumPreview: "Aperçu du parcours premium", lockedTitle: "Cette leçon fait partie du parcours premium.",
    lockedDescription: "Cette leçon est un aperçu. Connectez-vous et saisissez un code fourni par le propriétaire de l'académie pour débloquer son contenu pédagogique.",
    viewMembership: "Voir les options d'adhésion", prototypeOnly: "Prototype uniquement · Aucune donnée bancaire n'est collectée.",
    videoFallback: "Vidéo pédagogique externe", videoSource: "Voir sur YouTube",
    videoLanguageLabel: "LANGUE DE LA VIDÉO", videoEnglish: "English", videoArabic: "العربية",
    videoUnavailable: "Aucune vidéo adaptée en arabe n'a encore été sélectionnée pour cette leçon.",
    videoBy: "Vidéo de", youtubeSource: "Source YouTube", videoSafety: "Vidéo tierce intégrée depuis YouTube. Le créateur n'approuve pas MOFID Digital Academy.",
    videoCredit: "Crédit vidéo : CrashCourse — « What Is Artificial Intelligence? Crash Course AI #1 ».",
    endorsement: "Intégrée depuis YouTube. Le créateur n'est ni affilié à MOFID Digital Academy ni partenaire.",
    notesTitle: "Notes du cours", notesIntro: "Gardez ces idées à l'esprit pendant cette leçon.",
    exerciseTitle: "À vous de jouer", exercisePrompt: "Choisissez une tâche quotidienne. Notez votre objectif, le contexte qu'un outil d'IA doit connaître et la façon dont vous vérifierez le résultat.",
    markComplete: "Marquer comme terminée", completed: "Leçon terminée", completionTitle: "Votre progression",
    completionText: "Ce cours guidé comprend huit leçons. Connectez-vous pour retrouver votre progression sur vos appareils ; les leçons premium nécessitent un accès actif.",
    lockedNote: "Inclus dans le parcours premium", lessonDescriptions: [
      "Une introduction accessible à la notion d'intelligence artificielle.",
      "Découvrez comment l'IA générative crée des textes, images et autres contenus.",
      "Apprenez à donner un contexte et une tâche précise à un outil d'IA.",
      "Repérez les incertitudes, le manque de contexte et les limites courantes.",
      "Vérifiez les affirmations et recherchez des sources fiables.",
      "Utilisez l'IA de façon responsable et protégez les données personnelles.",
      "Choisissez vos outils selon la tâche et leurs limites.",
      "Combinez les notions du cours dans un processus de travail quotidien."
    ],
    lessonNotes: [
      "L'IA désigne un ensemble de systèmes informatiques capables d'effectuer des tâches associées à l'intelligence humaine. Chaque système répond à des tâches particulières ; ils ne réfléchissent ni n'apprennent tous de la même façon.",
      "L'IA générative produit de nouveaux contenus à partir de modèles appris sur des exemples. Une réponse fluide n'est pas forcément exacte ou comprise."
    ],
    dashEyebrow: "VOTRE ESPACE D'APPRENTISSAGE", dashTitle: "Ravi de vous retrouver.",
    dashIntro: "Un peu de pratique chaque jour fait la différence. Reprenez votre parcours ou explorez-en un nouveau.",
    statCompleted: "Leçons terminées", statPaths: "Parcours en cours", statSaved: "À lire plus tard",
    yourPaths: "Vos parcours", nextLesson: "Prochaine leçon conseillée",
    continue: "Continuer", activityTitle: "Activité récente", savedTitle: "Cours enregistrés",
    activityItems: ["A commencé les fondamentaux de l'IA", "A exploré les parcours", "A enregistré IA et bureautique"],
    activityWhen: ["Aujourd'hui", "Hier", "Il y a 3 jours"], savedRemove: "Retirer",
    noSaved: "Enregistrez un cours depuis les parcours pour le retrouver ici.",
    projectsHeading: "Projets pratiques", projectsLead: "Utilisez l'IA comme un outil, pas comme un raccourci. Chaque projet présente un objectif, des étapes, des compétences et une liste de vérification.",
    objective: "Objectif", instructions: "Étapes", skills: "Compétences", checklist: "Liste de vérification",
    projectCards: [
      { title: "Créer un document professionnel", objective: "Transformer un brief en une page claire et soignée avec l'aide de l'IA.", instructions: ["Définissez le public et l'objectif.", "Demandez un premier plan avec un contexte non sensible.", "Vérifiez les affirmations, ajustez le ton et finalisez le document."], skills: ["Conception de consignes", "Révision", "Vérification"], checks: ["Le public et l'objectif sont définis.", "Les faits sont vérifiés et le texte révisé.", "Le document final me ressemble."] },
      { title: "Créer un calendrier éditorial", objective: "Organiser un mois d'idées utiles pour un public et un objectif définis.", instructions: ["Choisissez un sujet, un public et un rythme de publication.", "Générez et classez des idées de contenu.", "Vérifiez la précision, la variété et le réalisme du calendrier."], skills: ["Idéation", "Planification", "Évaluation"], checks: ["Le public et l'objectif sont définis.", "Les idées sont organisées dans le calendrier.", "Le plan est réaliste et relu."] },
      { title: "Organiser une recherche", objective: "Créer une méthode reproductible pour trouver, résumer et vérifier l'information.", instructions: ["Formulez une question de recherche précise.", "Utilisez l'IA pour organiser des notes issues de sources accessibles.", "Reliez les affirmations aux sources originales et notez les incertitudes."], skills: ["Recherche", "Synthèse", "Vérification des sources"], checks: ["La question de recherche est précise.", "Les affirmations importantes renvoient à leurs sources.", "Les incertitudes sont indiquées."] },
      { title: "Concevoir un flux de travail", objective: "Cartographier une tâche répétitive et définir comment l'IA peut aider avec contrôle humain.", instructions: ["Décomposez une tâche hebdomadaire en étapes.", "Choisissez une étape peu risquée à assister avec l'IA.", "Ajoutez une vérification humaine et protégez les données privées."], skills: ["Cartographie", "Usage responsable", "Planification"], checks: ["Les étapes sont clairement définies.", "Une vérification humaine est prévue.", "Les données sensibles ne sont pas incluses."] }
    ],
    pricingEyebrow: "LA TRANSPARENCE AVANT TOUT", pricingHeading: "Un modèle pour chaque point de départ",
    pricingIntro: "Ces exemples présentent des niveaux d'accès possibles. Les tarifs sont indicatifs et ne constituent pas une offre.",
    illustrative: "Prix indicatif · Sans offre réelle", perMonth: "/ mois (exemple)",
    pricingPlans: [
      { name: "Apprentissage gratuit", price: "0 $", description: "Explorez des leçons introductives et découvrez l'IA en confiance.", features: ["Accès libre à certaines leçons", "Ressources d'introduction", "Exemples de projets et exercices"] },
      { name: "Un parcours individuel", price: "9 $", description: "Un accès hypothétique à un parcours complet et ciblé.", features: ["Un parcours complet", "Exercices guidés et notes", "Suivi de progression"] },
      { name: "Toute l'académie", price: "19 $", description: "Un accès hypothétique à tout l'institut IA initial.", features: ["Tous les parcours IA et productivité", "Toutes les leçons et projets", "Cours enregistrés et tableau de bord"] }
    ],
    choosePlan: "Explorer cette offre démo", priceDisclaimer: "Prototype : aucun abonnement n'est proposé. Ces tarifs sont des exemples. Aucun paiement n'est collecté ou traité.",
    aboutEyebrow: "UNE PLATEFORME D'APPRENTISSAGE PRATIQUE", aboutHeading: "Rendre les savoirs plus accessibles",
    aboutParagraphs: ["MOFID Digital Academy est un concept de plateforme pédagogique numérique destiné à organiser l'éducation numérique pratique et à faciliter l'apprentissage grâce à des parcours structurés, des exercices et des ressources sélectionnées.", "L'institut initial se concentre exclusivement sur l'IA et la productivité pour les débutants, les étudiants et les professionnels. L'objectif est de relier les fondamentaux à des tâches concrètes du quotidien.", "La plateforme est conçue pour évoluer. De futurs instituts pourraient aborder le développement web, le marketing digital, l'analyse de données, le design, les langues et les compétences bureautiques, sans refonte de l'expérience principale."],
    futureInstitutes: "Instituts futurs envisagés", aboutPrinciples: ["Parcours clairs", "Pratique au cœur des cours", "Technologie responsable", "Apprentissage accessible et flexible"],
    contactEyebrow: "VOTRE AVIS NOUS INTÉRESSE", contactHeading: "Contacter l'académie",
    contactIntro: "Posez une question ou partagez un avis sur ce prototype pédagogique. Ce formulaire affiche uniquement un retour simulé.",
    contactEmailTitle: "E-mail", contactEmailText: "Une adresse de démonstration est affichée uniquement pour l'interface.",
    formName: "Votre nom (facultatif)", formEmail: "Adresse e-mail", formSubject: "Objet", formMessage: "Message",
    formSubmit: "Prévisualiser le message", formPrivacy: "Formulaire prototype uniquement. Aucun message n'est envoyé, enregistré ou partagé.",
    formSuccess: "Votre message de démonstration est pris en compte dans cet aperçu. Rien n'a été envoyé ni enregistré.",
    routeNotFound: "Cette page est introuvable.", backHome: "Retour à l'accueil",
    faqAnchor: "Questions fréquentes", enrollment: "Inscrit",
    continueCourse: "Continuer le cours", saveCourse: "Enregistrer", savedCourse: "Enregistré",
    removeSaved: "Cours retiré de votre liste.", courseSaved: "Cours enregistré pour plus tard.",
    lessonCompleteToast: "Bravo ! Votre progression a été mise à jour.", alreadyComplete: "Cette leçon est déjà terminée.",
    lockedToast: "Saisissez un code d'accès pour débloquer cette leçon.", demoMembership: "L'adhésion est une démonstration. Aucun paiement n'est traité.",
    membershipPitch: "Découvrez des options d'accès illustratives. Aucun achat n'est possible dans ce prototype.",
    nextAfter: "À suivre", dashboardProgress: "Progression",
    pathTopics: "thèmes", pathDescriptions: [
      "Comprendre l'IA, les systèmes génératifs, leurs limites et les outils utilisés.",
      "Utiliser l'IA pour écrire, rechercher, préparer des documents et planifier son travail.",
      "Transformer des idées en contenus utiles et organiser un processus créatif.",
      "Découvrir des usages pratiques et responsables de l'IA pour les petites entreprises.",
      "Développer de bonnes méthodes de recherche, résumer, interpréter les données et vérifier les résultats."
    ],
    pathTopicsList: [
      ["Qu'est-ce que l'IA ?", "Comprendre l'IA générative", "Limites et usage responsable", "Découvrir les outils d'IA"],
      ["Écrire et organiser l'information", "Aide à la recherche", "Préparer des documents", "Planification assistée par IA", "Méthodes de productivité"],
      ["Trouver des idées de contenu", "Planifier ses contenus", "Aide à la rédaction", "Organiser un processus créatif"],
      ["Exemples de relation client", "Planifier des contenus", "Organiser des flux de travail", "Tâches administratives assistées"],
      ["Techniques de recherche", "Résumer l'information", "Interpréter les données", "Vérifier les résultats d'IA"]
    ],
    pathName: ["Les fondamentaux de l'IA", "IA et productivité au bureau", "IA et création de contenu", "IA et petites entreprises", "Recherche et données avec l'IA"],
    pathIcons: ["✧", "▤", "✎", "↗", "⌕"],
    pathCounts: ["4 thèmes", "5 thèmes", "4 thèmes", "4 thèmes", "4 thèmes"],
    completionRate: "terminé", courseName: "Les fondamentaux de l'IA : premier cours pratique",
    pathFeature: "IA ET PRODUCTIVITÉ · FONDAMENTAUX", demoTestimonial: "Une manière plus claire de commencer à apprendre l'IA.",
    detailPathIntro: "Un parcours accessible aux débutants qui progresse des bases vers un usage pratique et responsable.",
    pathObjectives: "À la fin de ce parcours, vous pourrez expliquer les notions clés, reconnaître les limites, choisir les outils adaptés et vérifier leurs résultats.",
    freeBadge: "2 leçons gratuites", courseProgressText: "leçons terminées",
    tabNotes: "Notes", tabExercise: "Exercice", tabObjectives: "Objectifs",
    notesForFree: "Ces notes résument la leçon. Utilisez-les pour réfléchir, et non pour remplacer la vérification auprès de sources fiables.",
    lockedPrompt: "Le déverrouillage n'est pas disponible dans ce prototype. La page d'adhésion est informative."
  }
};

copy.ar = JSON.parse(JSON.stringify(copy.en));
Object.assign(copy.ar, {
  skip: "انتقل إلى المحتوى", navPaths: "مسارات التعلم", navProjects: "المشاريع", navAbout: "من نحن",
  navDashboard: "تعلمي", navPricing: "العضوية", navContact: "اتصل بنا", languageLabel: "اختر اللغة",
  navAccount: "تسجيل الدخول", navAccountAuthenticated: "الحساب",
  footerTagline: "تعلم الذكاء الاصطناعي. طبّقه. ابنِ مهارات حقيقية.", prototypeTag: "منصة تعليمية",
  footerExplore: "استكشف", footerCourse: "دورة مجانية", footerAcademy: "الأكاديمية", footerHelp: "المساعدة",
  footerFaq: "الأسئلة الشائعة", footerLegal: "© 2025 أكاديمية موفيد الرقمية. منصة تعليمية.",
  footerNote: "لا توجد معالجة للدفع · بيانات تجريبية فقط",
  heroEyebrow: "تعلم عملي للذكاء الاصطناعي · مبني للإنتاجية اليومية",
  heroTitle: "أتقن الذكاء الاصطناعي من أجل <span>الإنتاجية الواقعية</span>",
  heroLead: "تعلم مهارات الذكاء الاصطناعي العملية عبر دروس منظمة وأمثلة واقعية وتمارين تطبيقية.",
  explorePaths: "استكشف مسارات التعلم", startFree: "ابدأ التعلم مجانًا",
  heroNote: "خطوة أولى واضحة بمستوى عملي يمكنك استخدامه فورًا.",
  dashboardLabel: "مساحة التعلم الخاصة بك", previewTitle: "أساسيات الذكاء الاصطناعي",
  previewSubtitle: "ابدأ بالأساسيات وتدرّب أثناء التعلم.", previewProgress: "تقدمك",
  previewLessons: ["ما هو الذكاء الاصطناعي؟", "شرح الذكاء الاصطناعي التوليدي", "صياغة التعليمات بوضوح"],
  previewContinue: "متابعة التعلم", freeLabel: "ابدأ مجانًا", previewPercent: "25%",
  metrics: ["5 مسارات عملية", "8 دروس موجهة", "تعلم بالوتيرة المناسبة لك"],
  pathKicker: "اختر اتجاهك", pathsTitle: "مسارات تعلم لمهام عملية",
  pathsIntro: "ابنِ عادات مفيدة في الذكاء الاصطناعي مهارة بعد مهارة، من خلال دروس مبسطة وتمارين واقعية.",
  allPaths: "عرض جميع مسارات التعلم", pathCourses: "موضوعات موجهة", pathLevel: "مناسب للمبتدئين",
  courseKicker: "ابدأ بالأساسيات", courseTitle: "دورتك العملية الأولى في الذكاء الاصطناعي",
  courseDescription: "مقدمة منظمة في الذكاء الاصطناعي وأدواته التوليدية والاستخدام المسؤول يوميًا.",
  free: "مجاني", beginner: "مبتدئ", lessons: "8 دروس", courseLength: "حوالي 75 دقيقة",
  openCourse: "استكشف الدورة المجانية", included: "مضمن في أساسيات الذكاء الاصطناعي",
  whyKicker: "تعلم حقيقي", whyTitle: "الوضوح قبل التعقيد",
  whyIntro: "ابنِ الثقة عبر تعلم منظم، وليس مجموعة فيديوهات منفصلة.",
  benefits: [
    ["01", "تعلم بترتيب واضح", "انتقل من المفاهيم الأساسية إلى سير عمل عملي قابل للتكرار."],
    ["02", "تدرّب أثناء التعلم", "تمارين قصيرة تساعدك على تحويل الأفكار إلى مهارات قابلة للتطبيق."],
    ["03", "تابع تقدّمك", "شاهد مسارك والدروس المكتملة والخطوة التالية في مكان واحد."],
    ["04", "استخدم الذكاء الاصطناعي بوعي", "افهم الحدود وتحقق من النتائج وتحكّم في عملك."]
  ],
  freeKicker: "خطوة أولى مجانية", freeTitle: "جرّب الدرسين الأولين",
  freeIntro: "استكشف أساسيات الذكاء الاصطناعي مجانًا. الدرسان الأولان مفتوحان، والدرس المتبقي مظلّل بوضوح حتى يفعّل صاحب الأكاديمية وصوله.",
  practicalKicker: "تعلم بالصناعة", practicalTitle: "مشاريع صغيرة ونتائج مفيدة",
  practicalIntro: "تدرّب بمهمات واقعية تربط مفاهيم الذكاء الاصطناعي بالعمل اليومي.",
  projectsLink: "استكشف المشاريع العملية",
  testimonial: "«فهمت أخيرًا أين يناسب الذكاء الاصطناعي عملي، وأين أحتاج إلى الحكم البشري.»",
  testimonialLabel: "اقتباس توضيحي لشخصية تعليمية افتراضية",
  faqKicker: "من الجيد معرفته", faqTitle: "إجابات للأسئلة",
  faqs: [
    ["هل هذه مدرسة معتمدة؟", "أكاديمية موفيد الرقمية منصة تعليمية، ولا تدعي الاعتماد أو الشهادات الرسمية أو الشراكات أو وجود محاضرين معتمدين."],
    ["هل أحتاج خبرة مسبقة؟", "لا. المسارات الأولية مصممة للمبتدئين وتشرح المفاهيم بلغة بسيطة."],
    ["هل تستضيف موفيد الفيديوهات؟", "لا. قد يتضمن الموقع فيديوهات عامة من YouTube مع نسبتها لمبدعيها، ولا يعني ذلك مصادقة المبدعين للموقع."],
    ["هل يمكن شراء عضوية؟", "لا. الأسعار توضيحية ولا توجد معالجة للدفع في الوقت الحالي."],
    ["هل يمكن التعلم بالعربية؟", "نعم. استخدم قائمة اللغة للتبديل إلى العربية، بما في ذلك اتجاه العرض RTL."]
  ],
  pathsEyebrow: "مهارات عملية منظمة", pathsHeading: "استكشف معهد الذكاء الاصطناعي والإنتاجية",
  pathsLead: "خمسة مسارات مناسبة للمبتدئين تحول موضوعًا واسعًا إلى مهارات قابلة للتعلم وممارسة واقعية.",
  pathObjective: "ما الذي ستتعلمه", pathStart: "عرض المسار", pathInclude: "ملخص المسار",
  coursePageTitle: "أساسيات الذكاء الاصطناعي: دورتك العملية الأولى",
  coursePageIntro: "افهم أساسيات الذكاء الاصطناعي واستخدم موردًا تعليميًا عامًا واتخذ خيارات مسؤولة أثناء التدريب.",
  courseObjectives: "أهداف التعلم",
  objectives: ["شرح الذكاء الاصطناعي والذكاء الاصطناعي التوليدي بلغة بسيطة.", "التعرف إلى نقاط القوة والحدود الشائعة لأدوات الذكاء الاصطناعي.", "اختيار الأداة المناسبة لمهمة بسيطة.", "مراجعة المعلومات المولدة قبل الاعتماد عليها."],
  lessonNavigation: "دروس الدورة", progressLabel: "تقدم الدورة", lessonLabel: "الدرس",
  freeAccess: "درس مجاني", premiumPreview: "معاينة مسار مدفوع", lockedTitle: "هذا الدرس ضمن المسار المدفوع.",
  lockedDescription: "سجّل الدخول وأدخل رمز الوصول المقدم من إدارة الأكاديمية لفتح مواد الدرس.",
  viewMembership: "عرض خيارات العضوية", prototypeOnly: "لا يتم جمع بيانات دفع.",
  videoLanguageLabel: "لغة الفيديو", videoEnglish: "English", videoArabic: "العربية",
  videoUnavailable: "لم يتم تحديد فيديو مناسب باللغة العربية لهذه الدرس بعد.",
  videoBy: "الفيديو من إعداد", youtubeSource: "المصدر على YouTube",
  videoSafety: "فيديو طرف ثالث مضمن من YouTube ولا يعني هذا مصادقة المبدع للأكاديمية.",
  notesTitle: "ملاحظات الدرس", notesIntro: "ضع هذه الأفكار في ذهنك أثناء دراسة الدرس.",
  exerciseTitle: "جرّب بنفسك", exercisePrompt: "اختر مهمة يومية، وحدد ما تريد تحقيقه والسياق الذي تحتاجه الأداة، وكيف ستتحقق من النتيجة.",
  markComplete: "إتمام الدرس", completed: "تم إتمام الدرس", completionTitle: "إكمال الدورة",
  completionText: "تتكون الدورة الموجهة من ثمانية دروس. سجّل الدخول لحفظ التقدم بين الأجهزة؛ الدروس المدفوعة تتطلب صلاحية نشطة.",
  lockedNote: "ضمن المسار المدفوع", lessonDescriptions: [
    "مقدمة للمبتدئين لما تعنيه الذكاء الاصطناعي.",
    "اكتشف كيف ينتج الذكاء الاصطناعي التوليدي نصوصًا وصورًا ومخرجات أخرى.",
    "تعلم كيف تمنح أداة الذكاء الاصطناعي سياقًا واضحًا ومهمة مفيدة.",
    "لاحظ الغموض والسياق الناقص والحدود الشائعة.",
    "تدرب على فحص الادعاءات وإيجاد مصادر موثوقة.",
    "استخدم الذكاء الاصطناعي بمسؤولية واحم الخصوصية والبيانات الشخصية.",
    "اختر الأدوات حسب المهمة واحتياجاتك وحدودها.",
    "ادمج مفاهيم الدورة في سير عمل عملي لعملك اليومي."
  ],
  dashEyebrow: "مساحة التعلم الخاصة بك", dashTitle: "مرحبًا بعودتك.",
  dashIntro: "الممارسة القليلة باستمرار تصنع فرقًا. تابع من حيث توقفت أو استكشف مسارًا جديدًا.",
  statCompleted: "دروس مكتملة", statPaths: "مسارات قيد التقدم", statSaved: "محفوظة لوقت لاحق",
  yourPaths: "مساراتك", nextLesson: "الدرس التالي المقترح", continue: "متابعة التعلم",
  activityTitle: "النشاط الأخير", savedTitle: "الدورات المحفوظة",
  savedRemove: "إزالة", noSaved: "احفظ دورة من صفحة المسارات لتظهر هنا.",
  projectsHeading: "مشاريع عملية", projectsLead: "استخدم الذكاء الاصطناعي كأداة لا كاختصار.",
  objective: "الهدف", instructions: "الخطوات", skills: "المهارات", checklist: "قائمة الإكمال",
  pricingEyebrow: "شفافية في التصميم", pricingHeading: "نموذج تعلم مناسب لكل بداية",
  pricingIntro: "خطط توضيحية لمستويات الوصول الممكنة. جميع الأسعار أمثلة وليست عروضًا حقيقية.",
  illustrative: "سعر توضيحي · ليس عرضًا", perMonth: "/ شهر (مثال)",
  choosePlan: "استكشف هذه الخطة التجريبية",
  priceDisclaimer: "إشعار: لا توجد اشتراكات هنا ولا معالجة لدفع.",
  aboutEyebrow: "منصة تعلم عملية", aboutHeading: "اجعل التعلم أسهل للتنقل",
  aboutParagraphs: [
    "أكاديمية موفيد الرقمية منصة تعليمية رقمية لتنظيم التعليم العملي وجعله متاحًا عبر مسارات ودروس وتمارين ومصادر منتقاة.",
    "تركز المعاهد الأولية على الذكاء الاصطناعي والإنتاجية للمبتدئين والطلاب والمهنيين.",
    "صُممت المنصة للتوسع مستقبلاً من دون تغيير تجربة التعلم الأساسية."
  ],
  futureInstitutes: "معاهد مستقبلية محتملة", aboutPrinciples: ["مسارات واضحة", "تعلم قائم على التدريب", "استخدام مسؤول للتقنية", "تعلم متاح ومناسب للجميع"],
  contactEyebrow: "يسعدنا سماع رأيك", contactHeading: "اتصل بالأكاديمية",
  contactIntro: "شارك سؤالًا أو ملاحظة حول المنصة التعليمية.", contactEmailTitle: "البريد الإلكتروني",
  contactEmailText: "عنوان توضيحي للواجهة فقط.", formName: "اسمك (اختياري)",
  formEmail: "البريد الإلكتروني", formSubject: "الموضوع", formMessage: "الرسالة",
  formSubmit: "معاينة الرسالة", formPrivacy: "نموذج تجريبي؛ لا يُرسل أو يُحفظ أو يُشارك أي رسالة.",
  formSuccess: "تمت معاينة الرد التجريبي. لم تُرسل أو تُحفظ أي بيانات.",
  routeNotFound: "تعذر العثور على هذه الصفحة.", backHome: "العودة إلى الرئيسية",
  faqAnchor: "الأسئلة الشائعة", enrollment: "مسجل", continueCourse: "متابعة الدورة",
  saveCourse: "حفظ الدورة", savedCourse: "محفوظة", removeSaved: "أزيلت الدورة من قائمتك.",
  courseSaved: "تم حفظ الدورة لوقت لاحق.", lessonCompleteToast: "تم تحديث تقدمك بنجاح.",
  alreadyComplete: "تم إتمام هذا الدرس بالفعل.", lockedToast: "أدخل رمز وصول لفتح هذا الدرس.",
  demoMembership: "العضوية صفحة توضيحية ولا تتم معالجة أي دفع.", nextAfter: "التالي",
  dashboardProgress: "التقدم", pathTopics: "موضوعات", courseProgressText: "دروس مكتملة",
  courseName: "أساسيات الذكاء الاصطناعي: دورتك العملية الأولى",
  pathFeature: "الذكاء الاصطناعي والإنتاجية · أساسيات",
  tabNotes: "الملاحظات", tabExercise: "تمرين", tabObjectives: "الأهداف",
  notesForFree: "تلخص هذه الملاحظات الدرس ولا تستبدل التحقق من مصادر موثوقة.",
  freeBadge: "درسان مجانيان",
  videoLanguageLabel: "لغة الفيديو", videoEnglish: "English", videoArabic: "العربية",
  routeNotFound: "تعذر العثور على هذه الصفحة.", backHome: "العودة إلى الرئيسية",
  admin: {
    title: "إدارة الأكاديمية", intro: "إدارة رموز الوصول أحادية الاستخدام وصلاحيات المتعلمين.",
    createCodes: "إنشاء رموز وصول", codeCount: "عدد الرموز", generate: "توليد الرموز",
    generatedTitle: "انسخ هذه الرموز الآن", generatedHelp: "لا يخزن الخادم الرموز الكاملة؛ لن تظهر هذه القائمة مجددًا.",
    copyCodes: "نسخ الرموز", codeList: "حالة رموز الوصول", codePrefix: "الرمز", status: "الحالة",
    created: "أُنشئ", activated: "مفعّل", activatedBy: "المتعلم المرتبط", new: "جديد",
    used: "مفعّل", revoked: "ملغى", active: "نشط", noAccess: "لا توجد صلاحية نشطة",
    revoke: "إلغاء رمز غير مستخدم", searchTitle: "البحث عن متعلمين",
    searchPlaceholder: "البحث بالبريد الإلكتروني", search: "بحث",
    noLearners: "لا يوجد متعلمون.", learnerProgress: "الدروس المكتملة", lastActivity: "آخر نشاط",
    access: "صلاحية المسار", grant: "منح الصلاحية", stop: "إيقاف الصلاحية",
    selectedLearner: "تفاصيل المتعلم", selectLearner: "اختر متعلمًا لعرض تقدمه ونشاطه.",
    verified: "متحقق منه", unverified: "غير متحقق", emptyCodes: "لم يُنشأ أي رمز وصول.",
    copySuccess: "تم نسخ الرموز.", accessUpdated: "تم تحديث صلاحية المتعلم.",
    codeRevoked: "تم إلغاء الرمز غير المستخدم.", codeCreatedNotice: "تم إنشاء رموز الوصول. انسخها واحفظها الآن.",
    copyFailure: "تعذر الوصول للحافظة. حدد الرموز وانسخها يدويًا."
  },
  account: {
    ...copy.en.account,
    title: "حساب المتعلم", intro: "سجّل الدخول لمزامنة تقدمك وإدارة صلاحية الوصول.",
    signIn: "تسجيل الدخول", createAccount: "إنشاء حساب", forgotPassword: "نسيت كلمة المرور؟",
    sendReset: "إرسال رابط الاستعادة", resendVerification: "إعادة إرسال بريد التحقق",
    backToSignIn: "العودة إلى تسجيل الدخول", signOut: "تسجيل الخروج",
    email: "البريد الإلكتروني", password: "كلمة المرور", confirmPassword: "تأكيد كلمة المرور",
    passwordHint: "استخدم من 12 إلى 128 حرفًا.",
    submitSignIn: "تسجيل الدخول", submitRegister: "إنشاء حساب", submitReset: "تعيين كلمة مرور جديدة",
    checkEmail: "إذا كان عنوان البريد مؤهلًا للتسجيل، فسيصلك رابط تحقق. راجع صندوق الوارد.",
    emailVerified: "تم التحقق من بريدك. سجّل الدخول للمتابعة.",
    resetSent: "إذا وجد حساب متحقق، فسيصلك رابط إعادة تعيين كلمة المرور.",
    resetDone: "تم تحديث كلمة المرور. سجّل الدخول بكلمة المرور الجديدة.",
    verifyLinkInvalid: "رابط التحقق غير صالح أو انتهت صلاحيته. اطلب رابطًا جديدًا.",
    resetLinkInvalid: "رابط الاستعادة غير صالح أو انتهت صلاحيته. اطلب رابطًا جديدًا.",
    resetWelcome: "اختر كلمة مرور جديدة. يمكن استخدام رابط الاستعادة مرة واحدة فقط.",
    serviceUnavailable: "خدمات الحساب غير متاحة. افتح الموقع عبر خادم الأكاديمية المهيأ.",
    loading: "جارٍ تحميل معلومات الحساب…", signInRequired: "سجّل الدخول لعرض لوحة التعلم.",
    emailVerifiedLabel: "تم التحقق من البريد", activeAccess: "صلاحية مسار التعلم نشطة لهذا الحساب.",
    noAccess: "أدخل رمز وصول مقدمًا من إدارة الأكاديمية لفتح الدروس المدفوعة.",
    completionSaved: "يتم حفظ التقدم في حساب المتعلم.", guestProgress: "يُحفظ تقدم الضيف في هذا المتصفح فقط.",
    redeemTitle: "تفعيل رمز مسار التعلم", redeemHelp: "الرموز مرتبطة بحسابك وليست بالجهاز.",
    accessCode: "رمز الوصول", redeem: "تفعيل الرمز", codeActivated: "تم تفعيل الوصول لهذا الحساب.",
    alreadyHasAccess: "لحسابك صلاحية وصول نشطة بالفعل.",
    codeInvalid: "رمز الوصول غير صالح.", codeUsed: "تم تفعيل رمز الوصول بالفعل.",
    codeRevoked: "تم إلغاء رمز الوصول.", lockedAction: "سجّل الدخول أو أدخل رمز وصول",
    accessBadge: "صلاحية مدفوعة نشطة", activityStarted: "بدأ درسًا", activityCompleted: "أتم درسًا",
    activitySaved: "حفظ مسارًا", activityRemoved: "أزال مسارًا", activityGranted: "مُنحت صلاحية الوصول",
    activityRevoked: "أوقف الوصول", lesson: "الدرس", path: "المسار",
    noActivity: "لا يوجد نشاط تعليمي حديث.", lastLesson: "آخر درس وصل إليه", inProgress: "قيد التقدم",
    errors: {
      EMAIL_INVALID: "أدخل عنوان بريد إلكتروني صالحًا.",
      PASSWORD_INVALID: "استخدم كلمة مرور من 12 إلى 128 حرفًا.",
      INVALID_CREDENTIALS: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      EMAIL_UNVERIFIED: "تحقق من بريدك قبل تسجيل الدخول.",
      CREDENTIALS_INVALID: "أدخل بريدًا إلكترونيًا وكلمة مرور صالحين.",
      TOKEN_INVALID: "الرابط غير صالح أو انتهت صلاحيته.",
      CODE_INVALID: "رمز الوصول غير صالح.",
      CODE_ALREADY_USED: "تم تفعيل رمز الوصول بالفعل.",
      CODE_REVOKED: "تم إلغاء رمز الوصول.",
      ACCESS_ALREADY_ACTIVE: "لحسابك صلاحية وصول نشطة بالفعل.",
      LESSON_LOCKED: "يتطلب هذا الدرس رمز وصول نشطًا.",
      CODE_COUNT_INVALID: "أنشئ من رمز واحد إلى 25 رمزًا في المرة الواحدة.",
      CODE_NOT_FOUND: "رمز الوصول غير موجود.",
      CODE_NOT_REVOCABLE: "لا يمكن إلغاء إلا رمز جديد وغير مستخدم.",
      LEARNER_INVALID: "اختر متعلمًا صالحًا.", LEARNER_NOT_FOUND: "المتعلم غير موجود.",
      ACCESS_STATE_INVALID: "اختر حالة تفعيل الصلاحية.",
      ADMIN_REQUIRED: "صلاحية المسؤول مطلوبة.", AUTH_REQUIRED: "سجّل الدخول للمتابعة.",
      RATE_LIMITED: "محاولات كثيرة. حاول مرة أخرى لاحقًا.",
      EMAIL_DELIVERY_FAILED: "تعذر إرسال البريد. تحقق من إعدادات SMTP وحاول مجددًا.",
      CSRF_INVALID: "حدّث الصفحة وحاول مرة أخرى.",
      INTERNAL_ERROR: "تعذر إكمال الطلب.",
      MEMBERSHIP_NOT_FOUND: "لا توجد صلاحية نشطة لهذا المتعلم لإيقافها."
    }
  },
  projectCards: [
    { title: "إنشاء مستند مهني", objective: "حوّل مسودة موجزة إلى مستند واضح ومنسق بصفحة واحدة باستخدام الذكاء الاصطناعي.", instructions: ["حدد الجمهور والهدف.", "اطلب مخططًا أوليًا مع سياق غير حساس.", "راجع كل ادعاء وعدل الأسلوب ونسق النسخة النهائية."], skills: ["صياغة التعليمات", "المراجعة", "التحقق"], checks: ["الجمهور والهدف واضحان.", "راجعت الحقائق وعدلت النص.", "النسخة النهائية تعبر عن أسلوبي."] },
    { title: "بناء تقويم للمحتوى", objective: "نظم شهرًا من أفكار المحتوى المفيدة لجمهور وهدف محددين.", instructions: ["اختر موضوعًا وجمهورًا وتواتر النشر.", "ولد الأفكار ورتبها.", "راجع الدقة والتنوع والجدول الواقعي."], skills: ["توليد الأفكار", "التخطيط", "التقييم"], checks: ["الجمهور والهدف محددان.", "الأفكار منظمة في تقويم مفيد.", "الخطة واقعية ومراجعة."] },
    { title: "تنظيم سير بحثي", objective: "أنشئ عملية قابلة للتكرار لجمع المعلومات وتلخيصها والتحقق منها.", instructions: ["اكتب سؤال بحث محددًا.", "استخدم الذكاء الاصطناعي لتنظيم الملاحظات من مصادر متاحة.", "ارجع الادعاءات إلى مصادرها الأصلية وسجل أوجه عدم اليقين."], skills: ["البحث", "التلخيص", "فحص المصادر"], checks: ["سؤال البحث محدد.", "الادعاءات مرتبطة بمصادرها.", "أوجه عدم اليقين مسجلة."] },
    { title: "تصميم سير إنتاجية", objective: "ارسم مهمة متكررة وحدد مكان استفادة الذكاء الاصطناعي مع حفظ مراجعة بشرية.", instructions: ["قسم المهمة الأسبوعية إلى خطوات.", "اختر خطوة منخفضة المخاطر للمساعدة.", "أضف نقطة مراجعة بشرية واحم البيانات الحساسة."], skills: ["رسم السير", "الاستخدام المسؤول", "التخطيط"], checks: ["خطوات السير واضحة.", "توجد مراجعة بشرية.", "البيانات الحساسة لا تدخل في التعليمات."] }
  ],
  pricingPlans: [
    { name: "تعلم مجاني", price: "$0", description: "استكشف دروسًا تمهيدية وابنِ ثقتك بالذكاء الاصطناعي.", features: ["الوصول إلى دروس مختارة", "موارد تمهيدية", "مشاريع وتمارين نموذجية"] },
    { name: "مسار تعلم فردي", price: "$9", description: "طريقة افتراضية للوصول إلى مسار واحد كامل ومركز.", features: ["مسار كامل", "تمرين موجه وملاحظات", "تتبع التقدم"] },
    { name: "الوصول الكامل للأكاديمية", price: "$19", description: "خيار افتراضي للوصول إلى جميع المعاهد الأولية.", features: ["جميع مسارات الذكاء الاصطناعي والإنتاجية", "جميع الدروس وأدلة المشاريع", "الدورات المحفوظة ولوحة التعلم"] }
  ],
  pathName: ["أساسيات الذكاء الاصطناعي", "الذكاء الاصطناعي للإنتاجية المكتبية", "الذكاء الاصطناعي لصناعة المحتوى", "الذكاء الاصطناعي للمشروعات الصغيرة", "البحث والبيانات بالذكاء الاصطناعي"],
  pathDescriptions: [
    "افهم الذكاء الاصطناعي والأنظمة التوليدية وحدودها والأدوات المستخدمة.",
    "استخدم الذكاء الاصطناعي في الكتابة والبحث والمستندات والتخطيط.",
    "حوّل الأفكار إلى خطط محتوى وسير عمل إبداعي منظم.",
    "اكتشف استخدامات عملية ومسؤولة للذكاء الاصطناعي في المشروعات الصغيرة.",
    "طوّر عادات بحث دقيقة وراجع المعلومات والبيانات والادعاءات."
  ],
  pathTopicsList: [
    ["ما هو الذكاء الاصطناعي؟", "فهم الذكاء الاصطناعي التوليدي", "الحدود والاستخدام المسؤول", "استكشاف أدوات الذكاء الاصطناعي"],
    ["الكتابة وتنظيم المعلومات", "مساعدة البحث", "تحضير المستندات", "التخطيط بمساعدة الذكاء الاصطناعي", "طرق الإنتاجية"],
    ["توليد أفكار المحتوى", "تخطيط النشر", "المساعدة في الصياغة", "تنظيم سير الإبداع"],
    ["أمثلة لخدمة العملاء", "تخطيط النشر", "تنظيم سير العمل", "المهام الإدارية المساعدة"],
    ["تقنيات البحث", "تلخيص المعلومات", "تفسير البيانات", "التحقق من نواتج الذكاء الاصطناعي"]
  ],
  pathCounts: ["4 موضوعات", "5 موضوعات", "4 موضوعات", "4 موضوعات", "4 موضوعات"],
  activityItems: ["بدأ أساسيات الذكاء الاصطناعي", "استكشف مسارات التعلم", "حفظ الذكاء الاصطناعي للإنتاجية المكتبية"],
  activityWhen: ["اليوم", "أمس", "منذ 3 أيام"]
});

const paths = [
  { icon: 0, topics: 0, courseCount: 0 },
  { icon: 1, topics: 1, courseCount: 1 },
  { icon: 2, topics: 2, courseCount: 2 },
  { icon: 3, topics: 3, courseCount: 3 },
  { icon: 4, topics: 4, courseCount: 4 }
];
const lessons = [
  { title: { en: "What is AI?", fr: "Qu'est-ce que l'IA ?", ar: "ما هو الذكاء الاصطناعي؟" }, description: 0, free: true },
  { title: { en: "Understanding Generative AI", fr: "Comprendre l'IA générative", ar: "فهم الذكاء الاصطناعي التوليدي" }, description: 1, free: true },
  { title: { en: "Prompting with purpose", fr: "Rédiger de bonnes consignes", ar: "صياغة أوامر ذات غرض واضح" }, description: 2 },
  { title: { en: "Limitations and responsible use", fr: "Limites et usage responsable", ar: "القيود والاستخدام المسؤول" }, description: 3 },
  { title: { en: "Checking AI-generated information", fr: "Vérifier les résultats générés", ar: "التحقق من المعلومات المولدة بالذكاء الاصطناعي" }, description: 4 },
  { title: { en: "Privacy and safe practice", fr: "Confidentialité et bonnes pratiques", ar: "الخصوصية والممارسة الآمنة" }, description: 5 },
  { title: { en: "Choosing AI tools", fr: "Choisir ses outils d'IA", ar: "اختيار أدوات الذكاء الاصطناعي" }, description: 6 },
  { title: { en: "Build a thoughtful workflow", fr: "Créer un processus de travail réfléchi", ar: "بناء سير عمل مدروس" }, description: 7 }
];
function lessonTitle(lesson) {
  return lesson.title[locale] || lesson.title.en;
}
const lessonVideos = [
  {
    en: { id: "a0_lo_GDcFw", title: "What Is Artificial Intelligence? Crash Course AI #1", creator: "CrashCourse" },
    ar: { id: "v7HFSZCgnrs", title: "ما هو الذكاء الإصطناعي ؟ | فِهموجرافيك ١", creator: "فهم للذكاء الاصطناعي | Fihm AI" }
  },
  {
    en: { id: "qYNweeDHiyU", title: "AI, Machine Learning, Deep Learning and Generative AI Explained", creator: "IBM Technology" },
    ar: { id: "MdNygtXOKeI", title: "مقدمة في الذكاء الاصطناعي التوليدي", creator: "ذكاء بالعربي" }
  },
  {
    en: { id: "_ZvnD73m40o", title: "Prompt Engineering Tutorial – Master ChatGPT and LLM Responses", creator: "freeCodeCamp.org" },
    ar: { id: "2_3WuekEg4s", title: "أساسيات هندسة أوامر الذكاء الاصطناعي - PROMPT ENGINEERING BASICS | وليد طه", creator: "Walid Taha" }
  },
  {
    en: { id: "cfqtFvWOfg0", title: "Why Large Language Models Hallucinate", creator: "IBM Technology" },
    ar: { id: "yV3I-MOz8O8", title: "Bytes of AI: AI Hallucinations? | بايت الذكاء: هلوسة الذكاء الاصطناعي؟", creator: "Qatar Foundation | مؤسسة قطر" }
  },
  {
    en: { id: "cUUei_rH5Os", title: "How to Fact-Check AI: Verify Claims, Citations, and Sources | AI Essentials 7", creator: "Prof. Ghassemi" },
    ar: { id: "E7zz-PjqDMU", title: "لا تثق في ChatGPT قبل أن تتحقق من مصادره... الطريقة التي يستخدمها الأساتذة المحترفون!", creator: "Dr. Mahmoud Bali | Social Work Hub" }
  },
  {
    en: { id: "dfAZbuAQxi8", title: "ChatGPT Privacy: What Not to Share and When to Double-Check | OpenAI Academy", creator: "OpenAI" },
    ar: { id: "VNvdpkMp10k", title: "ما هي ضوابط الخصوصية وسرية البيانات عند استخدام أدوات الذكاء الاصطناعي؟", creator: "TEQNYAT" }
  },
  {
    en: { id: "htZRCE2GgIs", title: "The Only AI Tools You Need (12-Minute Guide)", creator: "Jeff Su" },
    ar: { id: "rn_fTIgKfT0", title: "كيف تختار أداة الذكاء الاصطناعي (AI Tools) المناسبة لمشروعك؟ 5 أسئلة مهمة!", creator: "دقيقة برمجة" }
  },
  {
    en: { id: "Op_n3at4q-s", title: "AI in Action: Unlock productivity at work | Global Premiere 1 (English)", creator: "Microsoft Learn" },
    ar: { id: "sHJvIFxGrqE", title: "دليل استخدام الذكاء الاصطناعي لزيادة إنتاجية الموظفين | AI في بيئة العمل", creator: "Abdulwahab Alreyashi" }
  }
];
const futureInstitutes = {
  en: ["Web Development", "Digital Marketing", "Data Analysis", "Design", "Languages", "Digital Office Skills"],
  fr: ["Développement web", "Marketing digital", "Analyse de données", "Design", "Langues", "Bureautique"],
  ar: ["تطوير الويب", "التسويق الرقمي", "تحليل البيانات", "التصميم", "اللغات", "مهارات المكتب الرقمي"]
};
const icons = ["✦", "▤", "⌕", "↗", "✓"];
const main = document.querySelector("#main");
const toast = document.querySelector("#toast");
const languageSelect = document.querySelector("#languageSelect");
const menuToggle = document.querySelector("#menuToggle");
const navPanel = document.querySelector("#navPanel");
let locale = "en";
let selectedLesson = 0;
let activeTab = "notes";
let activeVideoLanguage = "en";
let toastTimer;
let completedLessons = loadSet("mofid-academy-completed");
let savedCourses = loadSet("mofid-academy-saved");
let currentUser = null;
let accountState = { completedLessons: [], startedLessons: [], savedPaths: [], activity: [] };
let csrfToken = "";
let authReady = false;
let accountServiceAvailable = true;
let accountMode = "login";
let accountNotice = "";
let accountNoticeError = false;
let accountEmailDraft = "";
let pendingPasswordResetToken = "";
let adminData = { codes: [], learners: [], selectedLearner: null, generatedCodes: [] };

class ApiError extends Error {
  constructor(code, message) {
    super(message || code);
    this.name = "ApiError";
    this.code = code;
  }
}

function loadSet(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter(Number.isInteger) : []);
  } catch (error) {
    console.error(`Unable to load ${key} from local storage.`, error);
    return new Set();
  }
}

function saveSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify([...value]));
  } catch (error) {
    console.error(`Unable to save ${key} to local storage.`, error);
    showToast(localizedText("تعذر حفظ التقدم في هذا المتصفح.", "La progression ne peut pas être enregistrée dans ce navigateur.", "Progress could not be saved in this browser."));
  }
}

function t(key) {
  return copy[locale]?.[key] ?? copy.en[key];
}

function localizedText(arabic, french, english) {
  return locale === "ar" ? arabic : locale === "fr" ? french : english;
}

async function apiRequest(path, options = {}) {
  if (location.protocol === "file:") {
    accountServiceAvailable = false;
    throw new ApiError("API_UNAVAILABLE");
  }
  const method = options.method || "GET";
  const headers = { Accept: "application/json" };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (method !== "GET" && method !== "HEAD") {
    if (!csrfToken) throw new ApiError("CSRF_INVALID");
    headers["X-CSRF-Token"] = csrfToken;
  }
  let response;
  try {
    response = await fetch(path, {
      method,
      headers,
      credentials: "same-origin",
      cache: "no-store",
      body: options.body === undefined ? undefined : JSON.stringify(options.body)
    });
  } catch (error) {
    accountServiceAvailable = false;
    throw new ApiError("API_UNAVAILABLE", error.message);
  }
  const text = await response.text();
  let payload = {};
  if (text && !response.headers.get("content-type")?.includes("application/json")) {
    throw new ApiError("API_UNAVAILABLE");
  }
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch (error) {
      console.error("Academy API returned invalid JSON.", error);
      throw new ApiError("RESPONSE_INVALID");
    }
  }
  if (!response.ok) {
    throw new ApiError(payload.error?.code || "REQUEST_FAILED", payload.error?.message);
  }
  accountServiceAvailable = true;
  return payload;
}

function apiErrorText(error) {
  if (error.code === "API_UNAVAILABLE") return copy[locale].account.serviceUnavailable;
  if (error.code === "RESPONSE_INVALID") return copy[locale].account.errors.INTERNAL_ERROR;
  return copy[locale].account.errors[error.code] || error.message || copy[locale].account.errors.INTERNAL_ERROR;
}

function applyLearnerState(state) {
  accountState = state;
  currentUser = state.user;
  completedLessons = new Set(state.completedLessons.filter(Number.isInteger).map(lessonNumber => lessonNumber - 1));
  savedCourses = new Set(state.savedPaths.filter(Number.isInteger));
}

async function refreshLearnerState() {
  const state = await apiRequest("/api/learner/state");
  applyLearnerState(state);
}

async function initializeAcademy() {
  try {
    const sessionState = await apiRequest("/api/auth/session");
    csrfToken = sessionState.csrfToken;
    currentUser = sessionState.user;
    if (currentUser) {
      await refreshLearnerState();
    } else {
      completedLessons = loadSet("mofid-academy-completed");
      savedCourses = loadSet("mofid-academy-saved");
    }
  } catch (error) {
    if (error.code !== "API_UNAVAILABLE") console.error("Unable to initialize learner account services.", error);
    accountServiceAvailable = false;
    currentUser = null;
    completedLessons = loadSet("mofid-academy-completed");
    savedCourses = loadSet("mofid-academy-saved");
  }
  authReady = true;
  await processAccountLink();
  renderRoute();
}

async function processAccountLink() {
  const params = new URLSearchParams(location.search);
  const verificationToken = params.get("verify");
  const resetToken = params.get("reset");
  if (!verificationToken && !resetToken) return;
  const linkLocale = params.get("lang");
  if (linkLocale === "fr" || linkLocale === "ar") {
    locale = linkLocale;
    applyLanguage();
  }
  if (verificationToken) {
    try {
      await apiRequest("/api/auth/verify-email", {
        method: "POST",
        body: { token: verificationToken }
      });
      accountNotice = copy[locale].account.emailVerified;
      accountNoticeError = false;
      accountMode = "login";
    } catch (error) {
      accountNotice = error.code === "TOKEN_INVALID"
        ? copy[locale].account.verifyLinkInvalid
        : apiErrorText(error);
      accountNoticeError = true;
    }
  } else {
    pendingPasswordResetToken = resetToken;
    accountMode = "reset";
    accountNotice = copy[locale].account.resetWelcome;
    accountNoticeError = false;
  }
  history.replaceState(null, "", `${location.pathname}${location.hash || "#account"}`);
  if (!location.hash) location.hash = "account";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function applyLanguage() {
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  languageSelect.value = locale;
  languageSelect.setAttribute("aria-label", t("languageLabel"));
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (t(key)) element.textContent = t(key);
  });
  renderRoute();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
}

function pathCard(index) {
  const c = copy[locale];
  return `<article class="path-card">
    <div class="path-icon" aria-hidden="true">${c.pathIcons[index]}</div>
    <h3>${escapeHtml(c.pathName[index])}</h3>
    <p>${escapeHtml(c.pathDescriptions[index])}</p>
    <div class="card-meta"><span>${escapeHtml(c.pathCounts[index])}</span><span>${escapeHtml(c.pathLevel)}</span></div>
    <a class="card-link" href="#path-${index}">${escapeHtml(c.pathStart)} <span aria-hidden="true">↗</span></a>
  </article>`;
}

function featuredCourse() {
  const c = copy[locale];
  return `<article class="featured-course">
    <span class="tag">${escapeHtml(c.pathFeature)}</span>
    <h3>${escapeHtml(c.courseName)}</h3>
    <p>${escapeHtml(c.courseDescription)}</p>
    <div class="feature-row">
      <div class="card-meta"><span>${escapeHtml(c.free)}</span><span>${escapeHtml(c.beginner)}</span><span>${escapeHtml(c.lessons)}</span><span>${escapeHtml(c.courseLength)}</span></div>
      <a class="button button-primary button-small" href="#course">${escapeHtml(c.openCourse)} <span aria-hidden="true">→</span></a>
    </div>
  </article>`;
}

function renderHome() {
  const c = copy[locale];
  const preview = c.previewLessons.map((name, index) => `<div class="preview-row"><span class="lesson-check" aria-hidden="true">${index === 0 ? "✓" : index === 1 ? "•" : "↗"}</span><span>${escapeHtml(name)}</span><span class="lesson-lock">${index > 1 ? "◌" : ""}</span></div>`).join("");
  const benefits = c.benefits.map(item => `<article class="benefit-card"><span class="number">${item[0]}</span><h3>${escapeHtml(item[1])}</h3><p>${escapeHtml(item[2])}</p></article>`).join("");
  const faqs = c.faqs.map(item => `<details><summary>${escapeHtml(item[0])}</summary><p>${escapeHtml(item[1])}</p></details>`).join("");
  main.innerHTML = `<section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <div class="eyebrow"><span class="status-dot" aria-hidden="true"></span>${escapeHtml(c.heroEyebrow)}</div>
        <h1>${c.heroTitle}</h1>
        <p class="hero-lead">${escapeHtml(c.heroLead)}</p>
        <div class="hero-actions"><a class="button button-primary" href="#paths">${escapeHtml(c.explorePaths)} <span aria-hidden="true">↗</span></a><a class="button button-secondary" href="#course">${escapeHtml(c.startFree)}</a></div>
        <div class="hero-note"><span class="status-dot" aria-hidden="true"></span>${escapeHtml(c.heroNote)}</div>
        <div class="metric-strip">${c.metrics.map((metric, i) => `<div class="metric"><strong>${["05", "08", "∞"][i]}</strong><span>${escapeHtml(metric)}</span></div>`).join("")}</div>
      </div>
      <div class="hero-visual" aria-label="${escapeHtml(localizedText("معاينة لوحة التعلم", "Aperçu du tableau de bord pédagogique", "Learning dashboard preview"))}">
        <div class="visual-glow"></div><div class="learning-preview">
          <div class="preview-top"><span class="preview-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${escapeHtml(c.dashboardLabel)}</span><span>•••</span></div>
          <div class="preview-main"><span class="preview-label">${escapeHtml(c.freeLabel)}</span><h2>${escapeHtml(c.previewTitle)}</h2><p>${escapeHtml(c.previewSubtitle)}</p>
            <div class="preview-progress"><span>${escapeHtml(c.previewProgress)}</span><strong>${c.previewPercent}</strong></div><div class="progress-track"><div class="progress-fill" style="width:25%"></div></div>
            <div class="preview-lessons">${preview}</div>
          </div>
          <div class="preview-foot"><span>${escapeHtml(c.previewContinue)}</span><span>${escapeHtml(c.freeBadge)}</span></div>
        </div>
      </div>
    </div>
  </section>
  <section class="section" id="paths"><div class="container">
    <div class="section-heading"><div><span class="kicker">${escapeHtml(c.pathKicker)}</span><h2>${escapeHtml(c.pathsTitle)}</h2></div><p>${escapeHtml(c.pathsIntro)}</p></div>
    <div class="path-grid">${paths.map((_, index) => pathCard(index)).join("")}</div>
    <div class="section-cta"><a class="button button-secondary" href="#paths">${escapeHtml(c.allPaths)} <span aria-hidden="true">→</span></a></div>
  </div></section>
  <section class="section section-soft"><div class="container">
    <div class="section-heading"><div><span class="kicker">${escapeHtml(c.courseKicker)}</span><h2>${escapeHtml(c.courseTitle)}</h2></div><p>${escapeHtml(c.courseDescription)}</p></div>
    ${featuredCourse()}
  </div></section>
  <section class="section"><div class="container">
    <div class="section-heading"><div><span class="kicker">${escapeHtml(c.whyKicker)}</span><h2>${escapeHtml(c.whyTitle)}</h2></div><p>${escapeHtml(c.whyIntro)}</p></div>
    <div class="benefit-grid">${benefits}</div>
  </div></section>
  <section class="section section-soft"><div class="container">
    <div class="section-heading"><div><span class="kicker">${escapeHtml(c.freeKicker)}</span><h2>${escapeHtml(c.freeTitle)}</h2></div><p>${escapeHtml(c.freeIntro)}</p></div>
    ${featuredCourse()}
  </div></section>
  <section class="section"><div class="container">
    <div class="section-heading"><div><span class="kicker">${escapeHtml(c.practicalKicker)}</span><h2>${escapeHtml(c.practicalTitle)}</h2></div><p>${escapeHtml(c.practicalIntro)}</p></div>
    <div class="project-grid">${c.projectCards.slice(0, 2).map((project, index) => `<article class="project-card"><span class="path-icon" aria-hidden="true">${icons[index]}</span><h2>${escapeHtml(project.title)}</h2><p>${escapeHtml(project.objective)}</p><a class="card-link" href="#projects">${escapeHtml(c.projectsLink)} <span aria-hidden="true">↗</span></a></article>`).join("")}</div>
  </div></section>
  <section class="section section-soft"><div class="container">
    <div class="section-heading"><div><span class="kicker">${escapeHtml(localizedText("تعلم بثقة", "APPRENDRE AVEC CONFIANCE", "LEARN WITH CONFIDENCE"))}</span><h2>${escapeHtml(c.demoTestimonial)}</h2></div></div>
    <blockquote class="quote-card">${escapeHtml(c.testimonial)}<small>${escapeHtml(c.testimonialLabel)}</small></blockquote>
  </div></section>
  <section class="section" id="faq"><div class="container">
    <div class="section-heading"><div><span class="kicker">${escapeHtml(c.faqKicker)}</span><h2>${escapeHtml(c.faqTitle)}</h2></div></div>
    <div class="faq-list">${faqs}</div>
  </div></section>`;
}

function renderPaths() {
  const c = copy[locale];
  const pathDetails = paths.map((_, index) => `<article class="path-detail">
    <span class="path-icon" aria-hidden="true">${c.pathIcons[index]}</span><h2>${escapeHtml(c.pathName[index])}</h2>
    <p>${escapeHtml(c.pathDescriptions[index])}</p><strong class="kicker">${escapeHtml(c.pathObjective)}</strong>
    <ul class="topic-list">${c.pathTopicsList[index].map(topic => `<li><span class="check-mark">✓</span>${escapeHtml(topic)}</li>`).join("")}</ul>
    <div class="feature-row"><span class="pill">${escapeHtml(c.pathCounts[index])}</span><a class="button button-secondary button-small" href="#path-${index}">${escapeHtml(c.pathStart)} <span aria-hidden="true">↗</span></a></div>
  </article>`).join("");
  main.innerHTML = `<section class="page-hero"><div class="container page-heading"><div class="breadcrumb"><a href="#home">${escapeHtml(localizedText("الرئيسية", "Accueil", "Home"))}</a><span>›</span><span>${escapeHtml(c.navPaths)}</span></div><span class="kicker">${escapeHtml(c.pathsEyebrow)}</span><h1>${escapeHtml(c.pathsHeading)}</h1><p>${escapeHtml(c.pathsLead)}</p></div></section>
  <section class="section"><div class="container"><div class="path-detail-grid">${pathDetails}</div>
    <div class="faq-disclaimer">${escapeHtml(c.pathObjectives)}</div>
    <div class="section-cta">${featuredCourse()}</div>
  </div></section>`;
}

function renderPathDetail(index) {
  const c = copy[locale];
  if (!Number.isInteger(index) || index < 0 || index >= paths.length) {
    renderNotFound();
    return;
  }
  const safeIndex = index;
  const topics = c.pathTopicsList[safeIndex].map(topic => `<li><span class="check-mark">✓</span>${escapeHtml(topic)}</li>`).join("");
  main.innerHTML = `<section class="page-hero"><div class="container page-heading">
    <div class="breadcrumb"><a href="#paths">${escapeHtml(c.navPaths)}</a><span>›</span><span>${escapeHtml(c.pathName[safeIndex])}</span></div>
    <span class="kicker">${escapeHtml(c.pathFeature)}</span><h1>${escapeHtml(c.pathName[safeIndex])}</h1><p>${escapeHtml(c.detailPathIntro)} ${escapeHtml(c.pathDescriptions[safeIndex])}</p>
  </div></section>
  <section class="section"><div class="container two-column">
    <div class="panel"><h2>${escapeHtml(c.pathInclude)}</h2><ul class="topic-list">${topics}</ul>
      <h3 style="margin-top:24px">${escapeHtml(c.courseObjectives)}</h3><p class="muted" style="font-size:12px">${escapeHtml(c.pathObjectives)}</p>
    </div>
    <aside class="panel"><span class="tag">${escapeHtml(c.freeBadge)}</span><h2 style="margin-top:14px">${escapeHtml(c.courseName)}</h2>
      <p class="muted" style="font-size:12px">${escapeHtml(c.courseDescription)}</p><div class="card-meta"><span>${escapeHtml(c.beginner)}</span><span>${escapeHtml(c.lessons)}</span></div>
      <a class="button button-primary" style="width:100%;margin-top:18px" href="#course">${escapeHtml(c.openCourse)}</a>
      <button class="button button-secondary" style="width:100%;margin-top:9px" type="button" data-save-path="${safeIndex}">${escapeHtml(savedCourses.has(safeIndex) ? c.savedCourse : c.saveCourse)}</button>
    </aside>
  </div></section>`;
}

function renderCourse() {
  const c = copy[locale];
  const lesson = lessons[selectedLesson];
  const isLocked = !lesson.free && !currentUser?.hasAccess;
  const completed = completedLessons.has(selectedLesson);
  const count = completedLessons.size;
  const progress = Math.round(count / lessons.length * 100);
  const lessonItems = lessons.map((item, index) => {
    const itemLocked = !item.free && !currentUser?.hasAccess;
    const itemDone = completedLessons.has(index);
    const itemStarted = accountState.startedLessons.includes(index + 1);
    return `<button class="lesson-item${itemLocked ? " locked" : ""}" type="button" data-lesson="${index}" aria-current="${selectedLesson === index}" aria-label="${escapeHtml(c.lessonLabel)} ${index + 1}: ${escapeHtml(lessonTitle(item))}${itemLocked ? `, ${escapeHtml(c.lockedNote)}` : ""}">
      <span class="lesson-number">${itemDone ? "✓" : String(index + 1).padStart(2, "0")}</span>
      <span class="lesson-label"><strong>${escapeHtml(lessonTitle(item))}</strong><small>${escapeHtml(itemLocked ? c.lockedNote : itemDone ? c.completed : itemStarted ? c.account.inProgress : c.freeAccess)}</small></span>
      <span class="lesson-state${itemLocked ? " locked" : ""}" aria-hidden="true">${itemLocked ? "🔒" : itemDone ? "✓" : "○"}</span>
    </button>`;
  }).join("");
  const selectedVideo = lessonVideos[selectedLesson][activeVideoLanguage];
  const video = `<section class="video-learning" aria-label="${escapeHtml(localizedText("فيديوهات الدرس", "Vidéos de la leçon", "Lesson learning videos"))}">
    <div class="video-toolbar">
      <div><span class="kicker">${escapeHtml(c.videoLanguageLabel)}</span><p class="video-topic">${escapeHtml(lessonTitle(lesson))}</p></div>
      <div class="video-language-switch" role="group" aria-label="${escapeHtml(localizedText("اختر لغة الفيديو", "Choisir la langue de la vidéo", "Choose video language"))}">
        <button class="video-language-button" type="button" data-video-language="en" aria-pressed="${activeVideoLanguage === "en"}">${escapeHtml(c.videoEnglish)}</button>
        <button class="video-language-button" type="button" data-video-language="ar" aria-pressed="${activeVideoLanguage === "ar"}">${escapeHtml(c.videoArabic)}</button>
      </div>
    </div>
    ${selectedVideo
      ? `<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(selectedVideo.id)}?rel=0" title="${escapeHtml(selectedVideo.title)} — ${escapeHtml(selectedVideo.creator)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
         <p class="video-attribution">${escapeHtml(c.videoBy)} <strong>${escapeHtml(selectedVideo.creator)}</strong> · <a href="https://www.youtube.com/watch?v=${encodeURIComponent(selectedVideo.id)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.youtubeSource)}: ${escapeHtml(selectedVideo.title)}</a><br>${escapeHtml(c.videoSafety)}</p>`
      : `<div class="video-unavailable" role="status"><span aria-hidden="true">ⓘ</span><p>${escapeHtml(c.videoUnavailable)}</p></div>`}
  </section>`;
  const content = isLocked
    ? ""
    : `<div class="course-tabs" role="tablist" aria-label="${escapeHtml(localizedText("محتوى الدرس", "Contenu de la leçon", "Lesson content"))}">
        <button class="tab-button" type="button" id="tab-notes" role="tab" aria-selected="${activeTab === "notes"}" aria-controls="tab-panel" data-tab="notes">${escapeHtml(c.tabNotes)}</button>
        <button class="tab-button" type="button" id="tab-exercise" role="tab" aria-selected="${activeTab === "exercise"}" aria-controls="tab-panel" data-tab="exercise">${escapeHtml(c.tabExercise)}</button>
        <button class="tab-button" type="button" id="tab-objectives" role="tab" aria-selected="${activeTab === "objectives"}" aria-controls="tab-panel" data-tab="objectives">${escapeHtml(c.tabObjectives)}</button>
      </div>
      <div class="tab-content" id="tab-panel" role="tabpanel" aria-labelledby="tab-${activeTab}">
        ${activeTab === "notes" ? `<h3>${escapeHtml(c.notesTitle)}</h3><p>${escapeHtml(c.notesForFree)}</p><p>${escapeHtml(c.lessonNotes[selectedLesson] || c.lessonNotes[0])}</p>`
          : activeTab === "exercise" ? `<div class="exercise-box"><h3>${escapeHtml(c.exerciseTitle)}</h3><p>${escapeHtml(c.exercisePrompt)}</p></div>`
            : `<h3>${escapeHtml(c.courseObjectives)}</h3><ul>${c.objectives.map(objective => `<li>${escapeHtml(objective)}</li>`).join("")}</ul>`}
      </div>
      <div class="complete-row"><p>${completed ? escapeHtml(c.completed) : escapeHtml(c.lessonLabel) + " " + (selectedLesson + 1) + " / 8"}</p><button class="button ${completed ? "button-secondary" : "button-primary"} button-small complete-button" type="button" data-action="complete-lesson" ${completed ? "disabled" : ""}>${escapeHtml(completed ? c.completed : c.markComplete)}</button></div>`;

  main.innerHTML = `  <section class="page-hero"><div class="container page-heading">
    <div class="breadcrumb"><a href="#paths">${escapeHtml(c.navPaths)}</a><span>›</span><a href="#path-0">${escapeHtml(c.pathName[0])}</a><span>›</span><span>${escapeHtml(c.navCourse || c.footerCourse)}</span></div>
    <span class="kicker">${escapeHtml(c.coursePageTitle)}</span><h1>${escapeHtml(c.courseName)}</h1><p>${escapeHtml(c.coursePageIntro)}</p>
  </div></section>
  <section class="section"><div class="container course-layout">
    <div class="course-main">
      ${video}
      <h2 class="course-title">${escapeHtml(lessonTitle(lesson))}</h2><p class="course-description">${escapeHtml(c.lessonDescriptions[lesson.description])}</p>
      ${isLocked ? `<div class="locked-notice" style="margin-top:16px"><span class="lock-icon" aria-hidden="true">🔒</span><h3>${escapeHtml(c.lockedTitle)}</h3><p>${escapeHtml(c.lockedDescription)}</p><a class="button button-primary button-small" href="#account">${escapeHtml(c.account.lockedAction)} <span aria-hidden="true">↗</span></a><a class="card-link" href="#pricing">${escapeHtml(c.viewMembership)} <span aria-hidden="true">↗</span></a><p class="demo-note">${escapeHtml(c.prototypeOnly)}</p></div>` : ""}
      ${content}
      <div class="panel" style="margin-top:18px"><h2>${escapeHtml(c.completionTitle)}</h2><p class="muted" style="font-size:11px">${escapeHtml(currentUser ? c.account.completionSaved : c.account.guestProgress)}</p><div class="course-progress-head"><span>${escapeHtml(c.progressLabel)}</span><strong>${count} / 8 · ${progress}%</strong></div><div class="progress-track" role="progressbar" aria-label="${escapeHtml(c.progressLabel)}" aria-valuemin="0" aria-valuemax="8" aria-valuenow="${count}"><div class="progress-fill" style="width:${progress}%"></div></div></div>
    </div>
    <aside class="course-sidebar">
      <div class="panel">
        <div class="course-progress"><div class="course-progress-head"><span>${escapeHtml(c.progressLabel)}</span><strong>${count}/8</strong></div><div class="progress-track" role="progressbar" aria-label="${escapeHtml(c.progressLabel)}" aria-valuemin="0" aria-valuemax="8" aria-valuenow="${count}"><div class="progress-fill" style="width:${progress}%"></div></div></div>
        <h2 style="font:600 16px var(--display)">${escapeHtml(c.lessonNavigation)}</h2><ol class="lesson-list">${lessonItems}</ol>
      </div>
    </aside>
  </div></section>`;
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(locale === "ar" ? "ar" : locale === "fr" ? "fr-FR" : "en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

function activityDescription(item, admin = false) {
  const c = copy[locale];
  const labels = {
    lesson_started: c.account.activityStarted,
    lesson_completed: c.account.activityCompleted,
    path_saved: c.account.activitySaved,
    path_removed: c.account.activityRemoved,
    access_granted: c.account.activityGranted,
    access_revoked: c.account.activityRevoked
  };
  const target = item.lessonNumber
    ? ` · ${escapeHtml(c.account.lesson)} ${item.lessonNumber}`
    : item.pathId !== null && item.pathId !== undefined
      ? ` · ${escapeHtml(c.pathName[item.pathId] || c.account.path)}`
      : "";
  const when = formatDate(item.createdAt);
  return `<li><span class="status-dot" aria-hidden="true"></span><span>${escapeHtml(labels[item.type] || item.type)}${target}<br><span class="activity-time">${escapeHtml(when)}</span></span></li>`;
}

function renderAccount() {
  const c = copy[locale];
  const a = c.account;
  const notice = accountNotice
    ? `<p class="form-feedback${accountNoticeError ? " error" : ""}" role="status" aria-live="polite">${escapeHtml(accountNotice)}</p>`
    : "";
  if (!authReady) {
    main.innerHTML = `<section class="section"><div class="container page-heading"><span class="kicker">${escapeHtml(a.title)}</span><h1>${escapeHtml(a.loading)}</h1></div></section>`;
    return;
  }
  if (currentUser) {
    const access = currentUser.hasAccess;
    main.innerHTML = `<section class="page-hero"><div class="container page-heading"><span class="kicker">${escapeHtml(a.title)}</span><h1 class="account-email">${escapeHtml(currentUser.email)}</h1><p>${escapeHtml(a.emailVerifiedLabel)} · ${escapeHtml(a.completionSaved)}</p></div></section>
      <section class="section"><div class="container account-layout">
        <section class="panel account-card"><span class="kicker">${escapeHtml(c.enrollment)}</span><h2>${escapeHtml(a.redeemTitle)}</h2>
          <p>${escapeHtml(access ? a.activeAccess : a.noAccess)}</p>
          ${access ? `<span class="tag">${escapeHtml(a.accessBadge)}</span>` : `<form class="form-grid" id="redeemForm"><div class="form-field"><label for="accessCode">${escapeHtml(a.accessCode)}</label><input id="accessCode" name="code" autocomplete="off" maxlength="40" required></div><button class="button button-primary" type="submit">${escapeHtml(a.redeem)}</button></form>`}
          ${notice}
        </section>
        <aside class="panel account-card"><h2>${escapeHtml(c.yourPaths)}</h2><p>${completedLessons.size} / ${lessons.length} ${escapeHtml(c.courseProgressText)}</p><div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${lessons.length}" aria-valuenow="${completedLessons.size}"><div class="progress-fill" style="width:${Math.round(completedLessons.size / lessons.length * 100)}%"></div></div>
          <div class="account-actions"><a class="button button-secondary button-small" href="#dashboard">${escapeHtml(c.navDashboard)}</a>${currentUser.role === "admin" ? `<a class="button button-secondary button-small" href="#admin">${escapeHtml(c.admin.title)}</a>` : ""}<button class="button button-secondary button-small" type="button" data-action="sign-out">${escapeHtml(a.signOut)}</button></div>
        </aside>
      </div></section>`;
    return;
  }

  const modes = [
    ["login", a.signIn],
    ["register", a.createAccount],
    ["forgot", a.forgotPassword]
  ];
  let form = "";
  if (accountMode === "register") {
    form = `<form class="form-grid" id="accountForm" data-mode="register">
      <div class="form-field"><label for="accountEmail">${escapeHtml(a.email)}</label><input id="accountEmail" name="email" type="email" autocomplete="email" maxlength="254" value="${escapeHtml(accountEmailDraft)}" required></div>
      <div class="form-field"><label for="accountPassword">${escapeHtml(a.password)}</label><input id="accountPassword" name="password" type="password" autocomplete="new-password" minlength="12" maxlength="128" required><small>${escapeHtml(a.passwordHint)}</small></div>
      <div class="form-field"><label for="accountConfirmPassword">${escapeHtml(a.confirmPassword)}</label><input id="accountConfirmPassword" name="confirmPassword" type="password" autocomplete="new-password" minlength="12" maxlength="128" required></div>
      <button class="button button-primary" type="submit">${escapeHtml(a.submitRegister)}</button>
    </form>`;
  } else if (accountMode === "forgot") {
    form = `<form class="form-grid" id="accountForm" data-mode="forgot">
      <div class="form-field"><label for="accountEmail">${escapeHtml(a.email)}</label><input id="accountEmail" name="email" type="email" autocomplete="email" maxlength="254" value="${escapeHtml(accountEmailDraft)}" required></div>
      <button class="button button-primary" type="submit">${escapeHtml(a.sendReset)}</button>
    </form>`;
  } else if (accountMode === "reset") {
    form = `<form class="form-grid" id="accountForm" data-mode="reset">
      <div class="form-field"><label for="accountPassword">${escapeHtml(a.password)}</label><input id="accountPassword" name="password" type="password" autocomplete="new-password" minlength="12" maxlength="128" required></div>
      <div class="form-field"><label for="accountConfirmPassword">${escapeHtml(a.confirmPassword)}</label><input id="accountConfirmPassword" name="confirmPassword" type="password" autocomplete="new-password" minlength="12" maxlength="128" required></div>
      <button class="button button-primary" type="submit">${escapeHtml(a.submitReset)}</button>
    </form>`;
  } else {
    form = `<form class="form-grid" id="accountForm" data-mode="login">
      <div class="form-field"><label for="accountEmail">${escapeHtml(a.email)}</label><input id="accountEmail" name="email" type="email" autocomplete="email" maxlength="254" value="${escapeHtml(accountEmailDraft)}" required></div>
      <div class="form-field"><label for="accountPassword">${escapeHtml(a.password)}</label><input id="accountPassword" name="password" type="password" autocomplete="current-password" maxlength="128" required></div>
      <button class="button button-primary" type="submit">${escapeHtml(a.submitSignIn)}</button>
      <div class="account-actions"><button class="text-button" type="button" data-account-mode="forgot">${escapeHtml(a.forgotPassword)}</button><button class="text-button" type="button" data-action="resend-verification">${escapeHtml(a.resendVerification)}</button></div>
    </form>`;
  }
  const modeButtons = modes.map(([mode, label]) => `<button class="account-tab${accountMode === mode ? " active" : ""}" type="button" data-account-mode="${mode}" aria-pressed="${accountMode === mode}">${escapeHtml(label)}</button>`).join("");
  const unavailable = !accountServiceAvailable ? `<p class="form-feedback error" role="status">${escapeHtml(a.serviceUnavailable)}</p>` : "";
  const signInLink = accountMode === "reset"
    ? `<button class="text-button" type="button" data-account-mode="login">${escapeHtml(a.backToSignIn)}</button>`
    : "";
  main.innerHTML = `<section class="page-hero"><div class="container page-heading"><span class="kicker">${escapeHtml(c.enrollment)}</span><h1>${escapeHtml(a.title)}</h1><p>${escapeHtml(a.intro)}</p></div></section>
    <section class="section"><div class="container account-layout account-layout-single"><section class="panel account-card">
      <div class="account-tabs" role="group" aria-label="${escapeHtml(a.title)}">${modeButtons}</div>
      ${unavailable}${notice}${accountMode === "reset" ? `<p class="form-note">${escapeHtml(a.resetWelcome)}</p>` : ""}
      ${form}${signInLink}
    </section></div></section>`;
}

function renderAdmin() {
  const c = copy[locale];
  const a = c.admin;
  if (!currentUser || currentUser.role !== "admin") {
    main.innerHTML = `<section class="section"><div class="container page-heading"><span class="kicker">403</span><h1>${escapeHtml(c.account.errors.ADMIN_REQUIRED)}</h1><a class="button button-primary" href="#account">${escapeHtml(c.navAccount)}</a></div></section>`;
    return;
  }
  const statusLabels = { new: a.new, activated: a.used, revoked: a.revoked };
  const codeRows = adminData.codes.length
    ? adminData.codes.map(code => `<tr><td><code>${escapeHtml(code.codePrefix)}</code></td><td>${escapeHtml(statusLabels[code.status] || code.status)}</td><td>${escapeHtml(code.activatedEmail || "—")}</td><td>${escapeHtml(formatDate(code.createdAt))}</td><td>${escapeHtml(formatDate(code.activatedAt))}</td><td>${code.status === "new" ? `<button class="text-button danger-text" type="button" data-revoke-code="${escapeHtml(code.id)}">${escapeHtml(a.revoke)}</button>` : ""}</td></tr>`).join("")
    : `<tr><td colspan="6">${escapeHtml(a.emptyCodes)}</td></tr>`;
  const generated = adminData.generatedCodes.length
    ? `<section class="admin-generated"><h3>${escapeHtml(a.generatedTitle)}</h3><p>${escapeHtml(a.generatedHelp)}</p><textarea id="generatedCodes" readonly rows="${Math.min(adminData.generatedCodes.length, 8)}">${escapeHtml(adminData.generatedCodes.join("\n"))}</textarea><button class="button button-secondary button-small" type="button" data-action="copy-codes">${escapeHtml(a.copyCodes)}</button></section>`
    : "";
  const learners = adminData.learners.length
    ? adminData.learners.map(learner => `<button class="learner-result${adminData.selectedLearner?.learner.id === learner.id ? " selected" : ""}" type="button" data-admin-learner="${escapeHtml(learner.id)}"><strong>${escapeHtml(learner.email)}</strong><span>${learner.completedLessons} / ${lessons.length} · ${escapeHtml(learner.hasAccess ? a.active : a.noAccess)}</span></button>`).join("")
    : `<p class="muted">${escapeHtml(a.noLearners)}</p>`;
  const detail = adminData.selectedLearner
    ? (() => {
      const { learner, progress, activity } = adminData.selectedLearner;
      const progressItems = progress.map(row => `<li>${escapeHtml(c.account.lesson)} ${row.lessonNumber} · ${row.completedAt ? escapeHtml(c.completed) : row.startedAt ? escapeHtml(a.status) : "—"}</li>`).join("");
      const recentActivity = activity.length ? activity.map(item => activityDescription(item, true)).join("") : `<li>${escapeHtml(a.selectLearner)}</li>`;
      return `<section class="panel admin-detail"><h3>${escapeHtml(learner.email)}</h3><p>${escapeHtml(learner.emailVerifiedAt ? a.verified : a.unverified)} · ${escapeHtml(a.lastActivity)}: ${escapeHtml(formatDate(learner.lastActivityAt))}</p><p>${escapeHtml(c.account.lastLesson)}: ${learner.lastLessonNumber ? `${escapeHtml(c.account.lesson)} ${learner.lastLessonNumber}` : "—"}</p><p>${escapeHtml(a.learnerProgress)}: ${progress.filter(row => row.completedAt).length} / ${lessons.length}</p><p>${escapeHtml(a.access)}: ${escapeHtml(learner.hasAccess ? a.active : a.noAccess)}</p>
        <button class="button ${learner.hasAccess ? "button-secondary" : "button-primary"} button-small" type="button" data-action="toggle-learner-access" data-learner-id="${escapeHtml(learner.id)}" data-active="${!learner.hasAccess}">${escapeHtml(learner.hasAccess ? a.stop : a.grant)}</button>
        <h4>${escapeHtml(c.progressLabel)}</h4><ul class="topic-list">${progressItems || `<li>${escapeHtml(c.account.guestProgress)}</li>`}</ul>
        <h4>${escapeHtml(c.activityTitle)}</h4><ul class="activity-list">${recentActivity}</ul>
      </section>`;
    })()
    : `<section class="panel admin-detail"><h3>${escapeHtml(a.selectedLearner)}</h3><p>${escapeHtml(a.selectLearner)}</p></section>`;
  const status = adminData.feedback
    ? `<p class="form-feedback${adminData.feedbackError ? " error" : ""}" role="status">${escapeHtml(adminData.feedback)}</p>`
    : "";
  main.innerHTML = `<section class="page-hero"><div class="container page-heading"><span class="kicker">${escapeHtml(a.title)}</span><h1>${escapeHtml(a.title)}</h1><p>${escapeHtml(a.intro)}</p></div></section>
    <section class="section"><div class="container admin-layout">
      <section class="panel admin-panel"><h2>${escapeHtml(a.createCodes)}</h2><form class="admin-create-form" id="codeForm"><div class="form-field"><label for="codeCount">${escapeHtml(a.codeCount)}</label><input id="codeCount" name="count" type="number" min="1" max="25" value="1" required></div><button class="button button-primary" type="submit">${escapeHtml(a.generate)}</button></form>${generated}</section>
      <section class="panel admin-panel"><h2>${escapeHtml(a.codeList)}</h2><div class="table-wrap"><table class="admin-table"><thead><tr><th>${escapeHtml(a.codePrefix)}</th><th>${escapeHtml(a.status)}</th><th>${escapeHtml(a.activatedBy)}</th><th>${escapeHtml(a.created)}</th><th>${escapeHtml(a.activated)}</th><th></th></tr></thead><tbody>${codeRows}</tbody></table></div></section>
      <section class="panel admin-panel"><h2>${escapeHtml(a.searchTitle)}</h2><form class="admin-search-form" id="learnerSearchForm"><div class="form-field"><label for="learnerQuery">${escapeHtml(a.searchPlaceholder)}</label><input id="learnerQuery" name="query" type="search" maxlength="254" value="${escapeHtml(adminData.query || "")}"></div><button class="button button-secondary" type="submit">${escapeHtml(a.search)}</button></form><div class="learner-results">${learners}</div></section>
      ${detail}${status}
    </div></section>`;
}

function renderDashboard() {
  const c = copy[locale];
  if (!currentUser) {
    main.innerHTML = `<section class="page-hero"><div class="container page-heading"><span class="kicker">${escapeHtml(c.dashEyebrow)}</span><h1>${escapeHtml(c.account.signInRequired)}</h1><a class="button button-primary" href="#account">${escapeHtml(c.account.signIn)}</a></div></section>`;
    return;
  }
  const count = completedLessons.size;
  const next = lessons.findIndex((lesson, index) => !completedLessons.has(index));
  const nextIndex = next < 0 ? 0 : next;
  const lastLessonNumber = accountState.user?.lastLessonNumber;
  const lastLessonText = Number.isInteger(lastLessonNumber) && lastLessonNumber >= 1 && lastLessonNumber <= lessons.length
    ? `<p>${escapeHtml(c.account.lastLesson)}: ${escapeHtml(lessonTitle(lessons[lastLessonNumber - 1]))}</p>`
    : "";
  selectedLesson = nextIndex;
  const enrolled = `<article class="enrolled-card"><span class="path-icon" aria-hidden="true">${c.pathIcons[0]}</span><div><h3>${escapeHtml(c.pathName[0])}</h3><p>${count} / 8 ${escapeHtml(c.courseProgressText)}</p><div class="progress-track"><div class="progress-fill" style="width:${Math.round(count / lessons.length * 100)}%"></div></div></div><a class="button button-secondary button-small" href="#course">${escapeHtml(c.continue)}</a></article>`;
  const savedContent = savedCourses.size
    ? [...savedCourses].filter(index => paths[index]).map(index => `<div class="saved-item"><strong>${escapeHtml(c.pathName[index])}</strong><button type="button" data-remove-saved="${index}">${escapeHtml(c.savedRemove)}</button></div>`).join("")
    : `<p class="muted" style="font-size:11px">${escapeHtml(c.noSaved)}</p>`;
  main.innerHTML = `<section class="page-hero"><div class="container page-heading"><span class="kicker">${escapeHtml(c.dashEyebrow)}</span><h1>${escapeHtml(c.dashTitle)}</h1><p>${escapeHtml(c.dashIntro)}</p></div></section>
  <section class="section"><div class="container">
    <div class="dashboard-welcome"><div><span class="kicker">${escapeHtml(c.enrollment)}</span><h2>${escapeHtml(c.pathName[0])}</h2><p>${escapeHtml(c.nextLesson)}: ${escapeHtml(lessonTitle(lessons[nextIndex]))}</p>${lastLessonText}</div><a class="button button-primary" href="#course">${escapeHtml(c.continueCourse)} <span aria-hidden="true">→</span></a></div>
    <div class="stat-grid" style="margin-top:16px"><div class="stat-card"><strong>${count}</strong><span>${escapeHtml(c.statCompleted)}</span></div><div class="stat-card"><strong>1</strong><span>${escapeHtml(c.statPaths)}</span></div><div class="stat-card"><strong>${savedCourses.size}</strong><span>${escapeHtml(c.statSaved)}</span></div></div>
    <div class="dashboard-grid">
      <section class="panel"><h2>${escapeHtml(c.yourPaths)}</h2>${enrolled}<div class="panel" style="margin-top:15px"><span class="kicker">${escapeHtml(c.nextAfter)}</span><h3 style="margin:8px 0">${escapeHtml(lessonTitle(lessons[nextIndex]))}</h3><p class="muted" style="font-size:11px">${escapeHtml(c.lessonDescriptions[lessons[nextIndex].description])}</p><a class="card-link" href="#course">${escapeHtml(c.continue)} <span aria-hidden="true">↗</span></a></div>
      </section>
      <div style="display:grid;gap:16px;align-content:start">
        <section class="panel"><h2>${escapeHtml(c.activityTitle)}</h2><ul class="activity-list">${accountState.activity.length ? accountState.activity.map(item => activityDescription(item)).join("") : `<li>${escapeHtml(c.account.noActivity)}</li>`}</ul></section>
        <section class="panel"><h2>${escapeHtml(c.savedTitle)}</h2><div class="saved-list">${savedContent}</div></section>
      </div>
    </div>
  </div></section>`;
}

function renderProjects() {
  const c = copy[locale];
  const projects = c.projectCards.map((project, index) => `<article class="project-card">
    <span class="tag">${escapeHtml(localizedText(`مشروع 0${index + 1}`, `PROJET 0${index + 1}`, `PROJECT 0${index + 1}`))}</span><h2>${escapeHtml(project.title)}</h2>
    <strong class="kicker">${escapeHtml(c.objective)}</strong><p>${escapeHtml(project.objective)}</p>
    <h3 style="margin:17px 0 7px;font:600 12px var(--display)">${escapeHtml(c.instructions)}</h3>
    <ol class="topic-list">${project.instructions.map(step => `<li><span class="check-mark">→</span>${escapeHtml(step)}</li>`).join("")}</ol>
    <h3 style="margin:15px 0 8px;font:600 12px var(--display)">${escapeHtml(c.skills)}</h3><div class="project-meta">${project.skills.map(skill => `<span class="pill">${escapeHtml(skill)}</span>`).join("")}</div>
    <div class="project-steps"><strong class="kicker">${escapeHtml(c.checklist)}</strong>${project.checks.map((check, checkIndex) => `<label><input type="checkbox" aria-label="${escapeHtml(check)}" data-project-check="${index}-${checkIndex}"><span>${escapeHtml(check)}</span></label>`).join("")}</div>
  </article>`).join("");
  main.innerHTML = `<section class="page-hero"><div class="container page-heading"><span class="kicker">${escapeHtml(c.practicalKicker)}</span><h1>${escapeHtml(c.projectsHeading)}</h1><p>${escapeHtml(c.projectsLead)}</p></div></section>
    <section class="section"><div class="container"><div class="project-grid">${projects}</div><div class="faq-disclaimer">${escapeHtml(c.exercisePrompt)}</div></div></section>`;
}

function renderPricing() {
  const c = copy[locale];
  const plans = c.pricingPlans.map((plan, index) => `<article class="price-card${index === 1 ? " recommended" : ""}">
    ${index === 1 ? `<span class="tag">${escapeHtml(localizedText("مسار موجه", "PARCOURS GUIDÉ", "GUIDED PATH"))}</span>` : `<span class="illustrative">${escapeHtml(c.illustrative)}</span>`}
    <h2>${escapeHtml(plan.name)}</h2><p>${escapeHtml(plan.description)}</p><div class="price">${escapeHtml(plan.price)}<small>${index === 0 ? "" : escapeHtml(c.perMonth)}</small></div>
    <ul class="check-list">${plan.features.map(feature => `<li><span class="check-mark">✓</span>${escapeHtml(feature)}</li>`).join("")}</ul>
    <button class="button ${index === 1 ? "button-primary" : "button-secondary"}" type="button" data-action="demo-membership">${escapeHtml(c.choosePlan)}</button>
  </article>`).join("");
  main.innerHTML = `<section class="page-hero"><div class="container page-heading"><span class="kicker">${escapeHtml(c.pricingEyebrow)}</span><h1>${escapeHtml(c.pricingHeading)}</h1><p>${escapeHtml(c.pricingIntro)}</p></div></section>
    <section class="section"><div class="container"><div class="pricing-grid">${plans}</div><p class="faq-disclaimer">${escapeHtml(c.priceDisclaimer)}</p></div></section>`;
}

function renderAbout() {
  const c = copy[locale];
  main.innerHTML = `<section class="page-hero"><div class="container page-heading"><span class="kicker">${escapeHtml(c.aboutEyebrow)}</span><h1>${escapeHtml(c.aboutHeading)}</h1></div></section>
  <section class="section"><div class="container about-grid">
    <div class="about-visual" role="img" aria-label="${escapeHtml(locale === "fr" ? "Identité MOFID Digital Academy" : "MOFID Digital Academy identity")}"><div class="about-orbit"><span>M.</span></div></div>
    <article class="about-copy"><span class="kicker">${escapeHtml(c.aboutEyebrow)}</span>${c.aboutParagraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join("")}</article>
  </div><div class="container" style="margin-top:22px"><section class="panel"><h2>${escapeHtml(c.futureInstitutes)}</h2><div class="future-list">${futureInstitutes[locale].map(institute => `<span class="pill">${escapeHtml(institute)}</span>`).join("")}</div><p class="demo-note">${escapeHtml(locale === "fr" ? "Possibilités futures uniquement — ces instituts ne sont pas encore proposés." : "Future possibilities only — these institutes are not currently available.")}</p></section></div></section>`;
}

function renderContact() {
  const c = copy[locale];
  main.innerHTML = `<section class="page-hero"><div class="container page-heading"><span class="kicker">${escapeHtml(c.contactEyebrow)}</span><h1>${escapeHtml(c.contactHeading)}</h1><p>${escapeHtml(c.contactIntro)}</p></div></section>
  <section class="section"><div class="container contact-grid">
    <aside class="contact-card"><h2>${escapeHtml(c.contactEmailTitle)}</h2><p>${escapeHtml(c.contactEmailText)}</p><span class="contact-email">hello@mofid.academy</span><div class="faq-disclaimer">${escapeHtml(c.formPrivacy)}</div></aside>
    <form class="contact-card form-grid" id="contactForm">
      <div class="form-field"><label for="contactName">${escapeHtml(c.formName)}</label><input id="contactName" name="name" autocomplete="name" maxlength="100"></div>
      <div class="form-field"><label for="contactEmail">${escapeHtml(c.formEmail)}</label><input id="contactEmail" name="email" type="email" autocomplete="email" maxlength="254" required></div>
      <div class="form-field"><label for="contactSubject">${escapeHtml(c.formSubject)}</label><input id="contactSubject" name="subject" maxlength="120" required></div>
      <div class="form-field"><label for="contactMessage">${escapeHtml(c.formMessage)}</label><textarea id="contactMessage" name="message" maxlength="2000" required></textarea></div>
      <p class="form-note">${escapeHtml(c.formPrivacy)}</p><button class="button button-primary" type="submit">${escapeHtml(c.formSubmit)} <span aria-hidden="true">→</span></button><p class="form-feedback" id="formFeedback" role="status" aria-live="polite"></p>
    </form>
  </div></section>`;
}

function renderNotFound() {
  const c = copy[locale];
  main.innerHTML = `<section class="section"><div class="container page-heading"><span class="kicker">404</span><h1>${escapeHtml(c.routeNotFound)}</h1><a class="button button-primary" href="#home">${escapeHtml(c.backHome)}</a></div></section>`;
}

function renderRoute() {
  const raw = location.hash.replace(/^#/, "");
  const [route, parameter] = raw.split("-");
  const knownRoutes = ["home", "paths", "course", "dashboard", "projects", "pricing", "about", "contact", "faq", "path", "account", "admin"];
  const currentRoute = raw === "" ? "home" : route;
  if (!knownRoutes.includes(currentRoute)) {
    renderNotFound();
    return;
  }
  if (currentRoute !== "admin") adminData.generatedCodes = [];
  switch (currentRoute) {
    case "home": renderHome(); break;
    case "paths": renderPaths(); break;
    case "course": renderCourse(); break;
    case "dashboard": renderDashboard(); break;
    case "account": renderAccount(); break;
    case "admin":
      renderAdmin();
      if (currentUser?.role === "admin" && !adminData.loaded) void loadAdminData();
      break;
    case "projects": renderProjects(); break;
    case "pricing": renderPricing(); break;
    case "about": renderAbout(); break;
    case "contact": renderContact(); break;
    case "path":
      if (!/^\d+$/.test(parameter || "")) {
        renderNotFound();
        break;
      }
      renderPathDetail(Number(parameter));
      break;
    case "faq":
      renderHome();
      requestAnimationFrame(() => document.querySelector("#faq")?.scrollIntoView());
      break;
    default: renderNotFound();
  }
  closeMenu();
  const accountLink = document.querySelector("#accountLink");
  if (accountLink) accountLink.textContent = currentUser ? copy[locale].navAccountAuthenticated : copy[locale].navAccount;
  if (currentRoute !== "faq") window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeMenu() {
  navPanel.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", localizedText("فتح قائمة التنقل", "Ouvrir le menu de navigation", "Open navigation menu"));
}

async function loadAdminData() {
  try {
    const [codeResult, learnerResult] = await Promise.all([
      apiRequest("/api/admin/codes"),
      apiRequest("/api/admin/learners")
    ]);
    adminData.codes = codeResult.codes;
    adminData.learners = learnerResult.learners;
    adminData.loaded = true;
    adminData.feedback = "";
    if (location.hash === "#admin") renderAdmin();
  } catch (error) {
    adminData.loaded = true;
    adminData.feedback = apiErrorText(error);
    adminData.feedbackError = true;
    if (location.hash === "#admin") renderAdmin();
  }
}

async function searchAdminLearners(query) {
  adminData.query = query;
  adminData.selectedLearner = null;
  adminData.feedback = "";
  try {
    const result = await apiRequest(`/api/admin/learners?q=${encodeURIComponent(query)}`);
    adminData.learners = result.learners;
    adminData.feedbackError = false;
  } catch (error) {
    adminData.feedback = apiErrorText(error);
    adminData.feedbackError = true;
  }
  if (location.hash === "#admin") renderAdmin();
}

async function loadAdminLearner(userId) {
  try {
    adminData.selectedLearner = await apiRequest(`/api/admin/learners/${encodeURIComponent(userId)}`);
    adminData.feedback = "";
    adminData.feedbackError = false;
  } catch (error) {
    adminData.feedback = apiErrorText(error);
    adminData.feedbackError = true;
  }
  if (location.hash === "#admin") renderAdmin();
}

async function submitAccountForm(form) {
  const formData = new FormData(form);
  const mode = form.dataset.mode;
  const body = {
    email: String(formData.get("email") || ""),
    locale
  };
  if (body.email) accountEmailDraft = body.email;
  accountNotice = "";
  accountNoticeError = false;
  try {
    if (mode === "register" || mode === "reset") {
      body.password = String(formData.get("password") || "");
      if (body.password !== String(formData.get("confirmPassword") || "")) {
        accountNotice = localizedText("كلمتا المرور غير متطابقتين.", "Les mots de passe ne correspondent pas.", "The passwords do not match.");
        accountNoticeError = true;
        renderAccount();
        return;
      }
    }
    if (mode === "login") {
      body.password = String(formData.get("password") || "");
      const result = await apiRequest("/api/auth/login", { method: "POST", body });
      csrfToken = result.csrfToken;
      currentUser = result.user;
      await refreshLearnerState();
      accountEmailDraft = "";
      accountNotice = "";
      location.hash = "dashboard";
      showToast(copy[locale].account.completionSaved);
      return;
    }
    if (mode === "register") {
      await apiRequest("/api/auth/register", { method: "POST", body });
      accountMode = "login";
      accountNotice = copy[locale].account.checkEmail;
      renderAccount();
      return;
    }
    if (mode === "forgot") {
      await apiRequest("/api/auth/forgot-password", { method: "POST", body });
      accountNotice = copy[locale].account.resetSent;
      accountMode = "login";
      renderAccount();
      return;
    }
    if (mode === "reset") {
      await apiRequest("/api/auth/reset-password", {
        method: "POST",
        body: { token: pendingPasswordResetToken, password: body.password }
      });
      pendingPasswordResetToken = "";
      accountMode = "login";
      accountNotice = copy[locale].account.resetDone;
      accountNoticeError = false;
      renderAccount();
    }
  } catch (error) {
    accountNotice = apiErrorText(error);
    accountNoticeError = true;
    renderAccount();
  }
}

async function resendVerification() {
  const email = document.querySelector("#accountEmail")?.value || accountEmailDraft;
  try {
    await apiRequest("/api/auth/resend-verification", {
      method: "POST",
      body: { email, locale }
    });
    accountNotice = copy[locale].account.checkEmail;
    accountNoticeError = false;
  } catch (error) {
    accountNotice = apiErrorText(error);
    accountNoticeError = true;
  }
  renderAccount();
}

async function signOut() {
  try {
    await apiRequest("/api/auth/logout", { method: "POST", body: {} });
    currentUser = null;
    accountState = { completedLessons: [], startedLessons: [], savedPaths: [], activity: [] };
    completedLessons = loadSet("mofid-academy-completed");
    savedCourses = loadSet("mofid-academy-saved");
    csrfToken = "";
    const anonymousSession = await apiRequest("/api/auth/session");
    csrfToken = anonymousSession.csrfToken;
    accountNotice = "";
    location.hash = "home";
    showToast(localizedText("تم تسجيل خروجك.", "Vous êtes déconnecté.", "You are signed out."));
  } catch (error) {
    if (error.code === "CSRF_INVALID" || error.code === "AUTH_REQUIRED") {
      try {
        const anonymousSession = await apiRequest("/api/auth/session");
        csrfToken = anonymousSession.csrfToken;
        await apiRequest("/api/auth/logout", { method: "POST", body: {} });
        currentUser = null;
        accountState = { completedLessons: [], startedLessons: [], savedPaths: [], activity: [] };
        completedLessons = loadSet("mofid-academy-completed");
        savedCourses = loadSet("mofid-academy-saved");
        csrfToken = "";
        const refreshedSession = await apiRequest("/api/auth/session");
        csrfToken = refreshedSession.csrfToken;
        location.hash = "home";
        return;
      } catch (refreshError) {
        showToast(apiErrorText(refreshError));
        return;
      }
    }
    showToast(apiErrorText(error));
  }
}

async function completeSelectedLesson() {
  if (completedLessons.has(selectedLesson)) {
    showToast(t("alreadyComplete"));
    return;
  }
  if (!lessons[selectedLesson]?.free && !currentUser?.hasAccess) {
    showToast(t("lockedToast"));
    return;
  }
  try {
    if (currentUser) {
      await apiRequest(`/api/learner/progress/${selectedLesson + 1}`, {
        method: "PUT",
        body: { completed: true }
      });
      await refreshLearnerState();
    } else {
      completedLessons.add(selectedLesson);
      saveSet("mofid-academy-completed", completedLessons);
    }
    renderCourse();
    showToast(t("lessonCompleteToast"));
  } catch (error) {
    if (error.code === "LESSON_LOCKED") {
      await refreshLearnerState().catch(refreshError => console.error("Unable to refresh access after a locked lesson response.", refreshError));
      renderCourse();
    }
    showToast(apiErrorText(error));
  }
}

async function toggleSavedPath(pathId) {
  if (!Number.isInteger(pathId) || !paths[pathId]) return;
  try {
    if (currentUser) {
      const method = savedCourses.has(pathId) ? "DELETE" : "POST";
      await apiRequest(`/api/learner/saved-paths/${pathId}`, { method });
      await refreshLearnerState();
    } else if (savedCourses.has(pathId)) {
      savedCourses.delete(pathId);
      saveSet("mofid-academy-saved", savedCourses);
    } else {
      savedCourses.add(pathId);
      saveSet("mofid-academy-saved", savedCourses);
    }
    showToast(savedCourses.has(pathId) ? t("courseSaved") : t("removeSaved"));
    renderRoute();
  } catch (error) {
    showToast(apiErrorText(error));
  }
}

async function redeemAccessCode(form) {
  const code = String(new FormData(form).get("code") || "");
  try {
    await apiRequest("/api/learner/codes/redeem", { method: "POST", body: { code } });
    await refreshLearnerState();
    accountNotice = copy[locale].account.codeActivated;
    accountNoticeError = false;
  } catch (error) {
    accountNotice = apiErrorText(error);
    accountNoticeError = true;
  }
  renderRoute();
}

async function createAccessCodes(form) {
  const count = Number(new FormData(form).get("count"));
  adminData.feedback = "";
  try {
    const result = await apiRequest("/api/admin/codes", { method: "POST", body: { count } });
    if (location.hash !== "#admin") return;
    adminData.generatedCodes = result.codes;
    adminData.feedback = copy[locale].admin.codeCreatedNotice;
    adminData.feedbackError = false;
    adminData.loaded = false;
    await loadAdminData();
    if (location.hash !== "#admin") {
      adminData.generatedCodes = [];
      return;
    }
    adminData.feedback = copy[locale].admin.codeCreatedNotice;
    adminData.feedbackError = false;
    renderAdmin();
  } catch (error) {
    adminData.feedback = apiErrorText(error);
    adminData.feedbackError = true;
    renderAdmin();
  }
}

async function revokeAccessCode(codeId) {
  try {
    await apiRequest(`/api/admin/codes/${encodeURIComponent(codeId)}/revoke`, { method: "POST", body: {} });
    adminData.feedback = copy[locale].admin.codeRevoked;
    adminData.feedbackError = false;
    adminData.loaded = false;
    await loadAdminData();
  } catch (error) {
    adminData.feedback = apiErrorText(error);
    adminData.feedbackError = true;
    renderAdmin();
  }
}

async function setLearnerAccess(userId, active) {
  try {
    await apiRequest(`/api/admin/learners/${encodeURIComponent(userId)}/access`, {
      method: "PATCH",
      body: { active }
    });
    adminData.feedback = copy[locale].admin.accessUpdated;
    adminData.feedbackError = false;
    const [detail, learners] = await Promise.all([
      apiRequest(`/api/admin/learners/${encodeURIComponent(userId)}`),
      apiRequest(`/api/admin/learners?q=${encodeURIComponent(adminData.query || "")}`)
    ]);
    adminData.selectedLearner = detail;
    adminData.learners = learners.learners;
    renderAdmin();
  } catch (error) {
    adminData.feedback = apiErrorText(error);
    adminData.feedbackError = true;
    renderAdmin();
  }
}

languageSelect.addEventListener("change", event => {
  locale = ["en", "fr", "ar"].includes(event.target.value) ? event.target.value : "en";
  applyLanguage();
});

menuToggle.addEventListener("click", () => {
  const open = navPanel.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open
    ? localizedText("إغلاق قائمة التنقل", "Fermer le menu de navigation", "Close navigation menu")
    : localizedText("فتح قائمة التنقل", "Ouvrir le menu de navigation", "Open navigation menu"));
});

window.addEventListener("hashchange", renderRoute);
window.addEventListener("offline", () => showToast(locale === "ar"
  ? "أنت غير متصل بالإنترنت. سيُحفظ التقدم المحلي عند توفر الاتصال."
  : locale === "fr"
    ? "Vous êtes hors ligne. La progression locale sera conservée."
    : "You are offline. Local progress will be preserved."));
window.addEventListener("online", () => showToast(locale === "ar"
  ? "تم استعادة الاتصال."
  : locale === "fr"
    ? "Connexion rétablie."
    : "Connection restored."));
document.addEventListener("click", event => {
  const lessonButton = event.target.closest("[data-lesson]");
  if (lessonButton) {
    selectedLesson = Number(lessonButton.dataset.lesson);
    const locked = !lessons[selectedLesson]?.free && !currentUser?.hasAccess;
    if (locked) {
      showToast(t("lockedToast"));
    } else if (currentUser) {
      void apiRequest(`/api/learner/progress/${selectedLesson + 1}`, {
        method: "PUT",
        body: { completed: false }
      }).then(refreshLearnerState).catch(error => showToast(apiErrorText(error)));
    }
    renderCourse();
    return;
  }
  const accountModeButton = event.target.closest("[data-account-mode]");
  if (accountModeButton) {
    accountMode = accountModeButton.dataset.accountMode;
    accountNotice = accountMode === "reset" ? copy[locale].account.resetWelcome : "";
    accountNoticeError = false;
    renderAccount();
    return;
  }
  const tabButton = event.target.closest("[data-tab]");
  if (tabButton) {
    activeTab = tabButton.dataset.tab;
    renderCourse();
    document.querySelector(`[data-tab="${activeTab}"]`)?.focus();
    return;
  }
  const action = event.target.closest("[data-action]");
  if (action?.dataset.action === "complete-lesson") {
    void completeSelectedLesson();
    return;
  }
  if (action?.dataset.action === "demo-membership") {
    showToast(t("demoMembership"));
    return;
  }
  if (action?.dataset.action === "sign-out") {
    void signOut();
    return;
  }
  if (action?.dataset.action === "resend-verification") {
    void resendVerification();
    return;
  }
  if (action?.dataset.action === "copy-codes") {
    const codeText = adminData.generatedCodes.join("\n");
    if (!navigator.clipboard) {
      adminData.feedback = copy[locale].admin.copyFailure;
      adminData.feedbackError = true;
      renderAdmin();
      return;
    }
    void navigator.clipboard.writeText(codeText).then(() => {
      adminData.feedback = copy[locale].admin.copySuccess;
      adminData.feedbackError = false;
      renderAdmin();
    }).catch(error => {
      console.error("Unable to copy generated access codes.", error);
      adminData.feedback = copy[locale].admin.copyFailure;
      adminData.feedbackError = true;
      renderAdmin();
    });
    return;
  }
  if (action?.dataset.action === "toggle-learner-access") {
    void setLearnerAccess(action.dataset.learnerId, action.dataset.active === "true");
    return;
  }
  const videoLanguageButton = event.target.closest("[data-video-language]");
  if (videoLanguageButton) {
    activeVideoLanguage = videoLanguageButton.dataset.videoLanguage === "ar" ? "ar" : "en";
    renderCourse();
    document.querySelector(`[data-video-language="${activeVideoLanguage}"]`)?.focus();
    return;
  }
  const removeButton = event.target.closest("[data-remove-saved]");
  if (removeButton) {
    void toggleSavedPath(Number(removeButton.dataset.removeSaved));
    return;
  }
  const saveButton = event.target.closest("[data-save-path]");
  if (saveButton) {
    void toggleSavedPath(Number(saveButton.dataset.savePath));
    return;
  }
  const revokeButton = event.target.closest("[data-revoke-code]");
  if (revokeButton) {
    void revokeAccessCode(revokeButton.dataset.revokeCode);
    return;
  }
  const learnerButton = event.target.closest("[data-admin-learner]");
  if (learnerButton) {
    void loadAdminLearner(learnerButton.dataset.adminLearner);
  }
});

document.addEventListener("submit", event => {
  if (event.target.id === "accountForm") {
    event.preventDefault();
    void submitAccountForm(event.target);
    return;
  }
  if (event.target.id === "redeemForm") {
    event.preventDefault();
    void redeemAccessCode(event.target);
    return;
  }
  if (event.target.id === "codeForm") {
    event.preventDefault();
    void createAccessCodes(event.target);
    return;
  }
  if (event.target.id === "learnerSearchForm") {
    event.preventDefault();
    const query = String(new FormData(event.target).get("query") || "").trim();
    void searchAdminLearners(query);
    return;
  }
  if (event.target.id !== "contactForm") return;
  event.preventDefault();
  const feedback = document.querySelector("#formFeedback");
  feedback.textContent = t("formSuccess");
  event.target.reset();
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (t(key)) element.textContent = t(key);
  });
  void initializeAcademy();
});
