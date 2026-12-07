import RiskMeter from "./RiskMeter";

const VERDICT = {
  Low: "No strong warning signs. Still be careful with personal details.",
  Medium: "Looks suspicious. Confirm with the sender another way before you click.",
  High: "Likely phishing. Don't open it or enter any details.",
};

const LEVEL_CLASS = { Low: "low", Medium: "mid", High: "high" };

export default function ResultCard({ scan }) {
  const showExplanation =
    scan.explanation && (scan.type === "message" || scan.reasons.length === 0);

  return (
    <section className={`result ${LEVEL_CLASS[scan.riskLevel]}`} aria-live="polite">
      <h2>{scan.riskLevel} risk</h2>
      <p className="verdict">{VERDICT[scan.riskLevel]}</p>

      <RiskMeter score={scan.riskScore} />
      <p className="score-text">Risk score: {scan.riskScore} out of 100</p>

      {scan.reasons.length > 0 && (
        <>
          <h3>What we found</h3>
          <ul>
            {scan.reasons.map((reason, i) => (
              <li key={i}>{reason}</li>
            ))}
          </ul>
        </>
      )}

      {showExplanation && <p className="explain">{scan.explanation}</p>}
    </section>
  );
}