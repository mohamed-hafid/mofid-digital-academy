const path = require("node:path");
const express = require("express");
const session = require("express-session");
const connectPgSimple = require("connect-pg-simple");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const pool = require("./db");
const config = require("./config");
const authRoutes = require("./auth-routes");
const learnerRoutes = require("./learner-routes");
const adminRoutes = require("./admin-routes");
const { requireCsrf } = require("./middleware");

const app = express();
const PgSessionStore = connectPgSimple(session);
const projectRoot = path.resolve(__dirname, "..");
const cspDirectives = {
  defaultSrc: ["'self'"],
  baseUri: ["'self'"],
  connectSrc: ["'self'"],
  fontSrc: ["'self'", "https://fonts.gstatic.com"],
  formAction: ["'self'"],
  frameAncestors: ["'none'"],
  frameSrc: ["https://www.youtube-nocookie.com"],
  imgSrc: ["'self'", "data:"],
  objectSrc: ["'none'"],
  scriptSrc: ["'self'"],
  styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"]
};
if (config.environment === "production") cspDirectives.upgradeInsecureRequests = [];

if (config.environment === "production") app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(helmet({
  contentSecurityPolicy: {
    directives: cspDirectives
  },
  crossOriginEmbedderPolicy: false
}));
app.use(helmet.referrerPolicy({ policy: "strict-origin-when-cross-origin" }));
app.use(express.json({ limit: "16kb", strict: true }));
app.use(session({
  name: "mofid.sid",
  store: new PgSessionStore({
    pool,
    tableName: "http_sessions",
    createTableIfMissing: false,
    pruneSessionInterval: 15
  }),
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  rolling: true,
  cookie: {
    httpOnly: true,
    secure: config.cookieSecure,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
  }
}));

app.use("/api", (req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: { code: "RATE_LIMITED", message: "Too many account requests. Try again later." } }
});
const redeemLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: { code: "RATE_LIMITED", message: "Too many code attempts. Try again later." } }
});

app.use("/api", (req, res, next) => {
  if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) return requireCsrf(req, res, next);
  next();
});
app.use("/api/auth", (req, res, next) => {
  if (req.method === "POST") return authLimiter(req, res, next);
  next();
}, authRoutes);
app.use("/api/learner/codes/redeem", (req, res, next) => {
  if (req.method === "POST") return redeemLimiter(req, res, next);
  next();
});
app.use("/api/learner", learnerRoutes);
app.use("/api/admin", adminRoutes);

app.get("/healthz", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({ status: "ok" });
  } catch (error) {
    res.setHeader("Cache-Control", "no-store");
    res.status(503).json({ status: "unavailable" });
  }
});

function sendPublicFile(fileName, contentType) {
  return (req, res, next) => {
    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", "no-store");
    res.sendFile(path.join(projectRoot, fileName), error => {
      if (error) next(error);
    });
  };
}

app.get("/", sendPublicFile("index.html", "text/html; charset=utf-8"));
app.get("/index.html", sendPublicFile("index.html", "text/html; charset=utf-8"));
app.get("/styles.css", (req, res, next) => {
  res.setHeader("Cache-Control", "public, max-age=3600, must-revalidate");
  res.sendFile(path.join(projectRoot, "styles.css"), error => {
    if (error) next(error);
  });
});
app.get("/app.js", (req, res, next) => {
  res.setHeader("Cache-Control", "public, max-age=3600, must-revalidate");
  res.sendFile(path.join(projectRoot, "app.js"), error => {
    if (error) next(error);
  });
});
app.get("/favicon.ico", (req, res) => res.status(204).end());
app.use("/api", (req, res) => res.status(404).json({ error: { code: "NOT_FOUND", message: "API endpoint not found." } }));
app.use((req, res) => res.status(404).send("Not found."));

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: { code: "JSON_INVALID", message: "Request body must contain valid JSON." } });
  }
  if (error.type === "entity.too.large") {
    return res.status(413).json({ error: { code: "REQUEST_TOO_LARGE", message: "Request body is too large." } });
  }
  console.error("Unhandled request error.", { name: error.name, code: error.code || "UNKNOWN" });
  res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "The request could not be completed." } });
});

module.exports = app;
