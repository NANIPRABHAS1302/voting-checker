const express = require("express");
const path = require("path");
const chatHandler = require("./api/chat");
const healthHandler = require("./api/health");

const app = express();
const PORT = process.env.PORT || 8080;
const PUBLIC_DIR = path.join(__dirname, "public");

app.disable("x-powered-by");
app.use(express.json({ limit: "16kb" }));

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

app.get("/health", healthHandler);
app.all("/api/chat", chatHandler);

// Serve only public frontend assets so backend files are never exposed
app.use(express.static(PUBLIC_DIR));

app.use("/api", (req, res) => {
  res.status(404).json({ error: "API route not found." });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Smart Voting Assistant server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
