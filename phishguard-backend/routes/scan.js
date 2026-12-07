const express = require("express");
const auth = require("../middleware/auth");
const Scan = require("../models/Scan");
const { checkUrl, getRiskLevel } = require("../utils/urlChecker");
const { analyzeMessage } = require("../utils/gemini");

const router = express.Router();

// POST /api/scan/url
router.post("/url", auth, async (req, res) => {
  try {
    const { url } = req.body;
    if (!url || !url.trim()) {
      return res.status(400).json({ message: "URL is required" });
    }

    const result = checkUrl(url);
    if (!result.valid) {
      return res.status(400).json({ message: "Please enter a valid URL" });
    }

    const scan = await Scan.create({
      user: req.userId,
      type: "url",
      input: url.trim(),
      riskScore: result.score,
      riskLevel: getRiskLevel(result.score),
      reasons: result.reasons,
      explanation: result.explanation,
    });

    res.status(201).json(scan);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/scan/message
router.post("/message", auth, async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ message: "Message is required" });
    }
    if (message.length > 5000) {
      return res.status(400).json({ message: "Message is too long (max 5000 characters)" });
    }

    // 1) Rule check on any links inside the message
    const links = message.match(/(https?:\/\/[^\s]+|www\.[^\s]+)/gi) || [];
    let ruleScore = 0;
    const ruleReasons = [];
    links.forEach((link) => {
      const r = checkUrl(link);
      if (r.valid) {
        ruleScore = Math.max(ruleScore, r.score);
        r.reasons.forEach((reason) => ruleReasons.push(`Link ${link}: ${reason}`));
      }
    });

    // 2) AI analysis (may fail when Gemini is busy)
    let ai = null;
    try {
      ai = await analyzeMessage(message);
    } catch (err) {
      console.log("AI failed:", err.message.slice(0, 200));
    }

    // No AI and no links means we have nothing honest to report
    if (!ai && links.length === 0) {
      return res.status(502).json({
        message: "The AI service is busy right now. Please try again in a minute.",
      });
    }

    // 3) Combine both
    const finalScore = Math.max(ai ? ai.riskScore : 0, ruleScore);

    const scan = await Scan.create({
      user: req.userId,
      type: "message",
      input: message.trim(),
      riskScore: finalScore,
      riskLevel: getRiskLevel(finalScore),
      reasons: [...(ai ? ai.reasons : []), ...ruleReasons],
      explanation: ai
        ? ai.explanation
        : "The AI service was busy, so only the links in this message were checked.",
    });

    res.status(201).json(scan);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/scan/history
router.get("/history", auth, async (req, res) => {
  try {
    const scans = await Scan.find({ user: req.userId }).sort({ createdAt: -1 }).limit(50);
    res.json(scans);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;