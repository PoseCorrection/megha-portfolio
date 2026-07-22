export default function ProjectVisual({ type, index }) {
  if (type === "audio") {
    return (
      <div className="project-visual audio-visual" aria-hidden="true">
        <div className="vinyl">
          <span />
        </div>
        <div className="audio-lines">
          {Array.from({ length: 14 }, (_, item) => <i key={item} />)}
        </div>
        <p>Listen · Learn · Share</p>
      </div>
    );
  }

  if (type === "campaign") {
    return (
      <div className="project-visual campaign-visual" aria-hidden="true">
        <div className="campaign-card campaign-card-one">10K+</div>
        <div className="campaign-card campaign-card-two">VOICE</div>
        <div className="campaign-card campaign-card-three">15</div>
        <span className="campaign-stamp">COMMUNITY</span>
      </div>
    );
  }

  return (
    <div className="project-visual editorial-visual" aria-hidden="true">
      <span className="editorial-index">0{index + 1}</span>
      <div className="editorial-card large">Ideas → systems</div>
      <div className="editorial-card small">POST</div>
      <div className="editorial-circle">5–6</div>
    </div>
  );
}
