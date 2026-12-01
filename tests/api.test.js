const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const healthHandler = require("../api/health");
const chatHandler = require("../api/chat");

function createMockRes() {
  const res = {
    statusCode: 200,
    headers: {},
    body: null,
    ended: false,
    setHeader(key, value) {
      this.headers[key.toLowerCase()] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      this.ended = true;
      return this;
    },
    end() {
      this.ended = true;
      return this;
    }
  };
  return res;
}

test("GET /api/health returns 200 and service metadata", () => {
  const req = { method: "GET" };
  const res = createMockRes();
  healthHandler(req, res);

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.status, "ok");
  assert.equal(res.body.service, "voting-checker");
  assert.equal(typeof res.body.timestamp, "string");
});

test("POST /api/health returns 405 Method Not Allowed", () => {
  const req = { method: "POST" };
  const res = createMockRes();
  healthHandler(req, res);

  assert.equal(res.statusCode, 405);
});

test("POST /api/chat returns ECI fallback replies across en, hi, and te when OPENAI_API_KEY is unset", async () => {
  const originalKey = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;

  try {
    const cases = [
      { lang: "en", message: "Is Aadhaar mandatory for voting?", expectMatch: /optional/i },
      { lang: "hi", message: "Minimum age for voting?", expectMatch: /18/ },
      { lang: "te", message: "How to register using Form 6?", expectMatch: /Form 6/ }
    ];

    for (const c of cases) {
      const req = { method: "POST", body: { message: c.message, lang: c.lang }, query: {} };
      const res = createMockRes();
      await chatHandler(req, res);

      assert.equal(res.statusCode, 200);
      assert.equal(res.body.source, "fallback");
      assert.equal(res.body.lang, c.lang);
      assert.match(res.body.reply, c.expectMatch);
    }
  } finally {
    if (originalKey !== undefined) {
      process.env.OPENAI_API_KEY = originalKey;
    }
  }
});

test("GET /api/chat supports query parameters and returns fallback response", async () => {
  const originalKey = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;

  try {
    const req = { method: "GET", query: { message: "How do I find my polling booth?", lang: "en" } };
    const res = createMockRes();
    await chatHandler(req, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.source, "fallback");
    assert.match(res.body.reply, /electoralsearch\.eci\.gov\.in/i);
  } finally {
    if (originalKey !== undefined) {
      process.env.OPENAI_API_KEY = originalKey;
    }
  }
});

test("POST /api/chat rejects empty and oversized payloads safely", async () => {
  const emptyReq = { method: "POST", body: { message: "   ", lang: "en" }, query: {} };
  const emptyRes = createMockRes();
  await chatHandler(emptyReq, emptyRes);
  assert.equal(emptyRes.statusCode, 400);
  assert.ok(emptyRes.body.error);

  const bigReq = { method: "POST", body: { message: "a".repeat(501), lang: "en" }, query: {} };
  const bigRes = createMockRes();
  await chatHandler(bigReq, bigRes);
  assert.equal(bigRes.statusCode, 400);
  assert.match(bigRes.body.error, /500/);

  const badMethodReq = { method: "DELETE", query: {} };
  const badMethodRes = createMockRes();
  await chatHandler(badMethodReq, badMethodRes);
  assert.equal(badMethodRes.statusCode, 405);
});

test("docs/architecture.json parses cleanly and defines all 4 swimlane layers", () => {
  const archPath = path.join(__dirname, "..", "docs", "architecture.json");
  const raw = fs.readFileSync(archPath, "utf8");
  const spec = JSON.parse(raw);

  assert.equal(spec.project, "voting-checker");
  assert.ok(Array.isArray(spec.layers));
  assert.equal(spec.layers.length, 4);

  const names = spec.layers.map((layer) => layer.name);
  assert.deepEqual(names, [
    "CLIENT & INPUT",
    "EDGE & ROUTING",
    "AI & FALLBACK ENGINE",
    "VERIFICATION & SAFETY"
  ]);
});
