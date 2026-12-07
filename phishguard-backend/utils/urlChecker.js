const SHORTENERS = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "is.gd", "ow.ly", "cutt.ly"];
const BAD_TLDS = [".xyz", ".top", ".tk", ".ml", ".click", ".zip", ".gq", ".cf"];
const KEYWORDS = [
  "login", "verify", "secure", "update", "account", "bank",
  "password", "free", "bonus", "gift", "urgent", "confirm",
];

function getRiskLevel(score) {
  if (score >= 60) return "High";
  if (score >= 25) return "Medium";
  return "Low";
}

function checkUrl(rawUrl) {
  const raw = rawUrl.trim();
  const hasProtocol = /^https?:\/\//i.test(raw);

  let url;
  try {
    url = new URL(hasProtocol ? raw : "http://" + raw);
  } catch (err) {
    return { valid: false };
  }

  const host = url.hostname.toLowerCase();
  if (!host.includes(".")) {
    return { valid: false };
  }

  let score = 0;
  const reasons = [];

  if (hasProtocol && url.protocol === "http:") {
    score += 15;
    reasons.push("Uses HTTP instead of secure HTTPS");
  }
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
    score += 30;
    reasons.push("Uses an IP address instead of a domain name");
  }
  if (raw.includes("@")) {
    score += 20;
    reasons.push("Contains '@', which can hide the real destination");
  }
  if (raw.length > 75) {
    score += 10;
    reasons.push("Very long URL");
  }
  if (host.split(".").length > 4) {
    score += 15;
    reasons.push("Has many subdomains");
  }
  if ((host.match(/-/g) || []).length >= 2) {
    score += 10;
    reasons.push("Domain contains many hyphens");
  }
  if (host.includes("xn--")) {
    score += 20;
    reasons.push("Uses lookalike (punycode) characters");
  }
  if (SHORTENERS.includes(host)) {
    score += 15;
    reasons.push("Uses a link shortener that hides the real destination");
  }
  if (BAD_TLDS.some((tld) => host.endsWith(tld))) {
    score += 15;
    reasons.push("Uses a domain ending often seen in scams");
  }

  const found = KEYWORDS.filter((word) => raw.toLowerCase().includes(word));
  if (found.length > 0) {
    score += Math.min(found.length * 8, 24);
    reasons.push("Contains suspicious words: " + found.join(", "));
  }

  score = Math.min(score, 100);

  const explanation =
    reasons.length === 0
      ? "No common phishing signs were found. Still, always be careful before entering personal information."
      : "This URL looks risky because: " + reasons.join("; ") + ".";

  return { valid: true, score, reasons, explanation };
}

module.exports = { checkUrl, getRiskLevel };