export default function RiskMeter({ score }) {
  return (
    <div className="meter" role="img" aria-label={`Risk score ${score} out of 100`}>
      <div className="meter-track">
        <span className="zone low" />
        <span className="zone mid" />
        <span className="zone high" />
        <span className="marker" style={{ left: `${score}%` }} />
      </div>
      <div className="meter-scale">
        <span>Low</span>
        <span>Medium</span>
        <span>High</span>
      </div>
    </div>
  );
}