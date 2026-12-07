import { useState } from "react";
import ProjectVisual from "../shared/ProjectVisual.jsx";
import Reveal from "../shared/Reveal.jsx";

export default function Research({ project }) {
  const [playing, setPlaying] = useState(false);
  const video = project.researchVideo;

  return (
    <section id="research" className="case-section section-light" aria-labelledby="research-title">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">03 · Research & evaluation</span>
          <h2 id="research-title">Listen for what people really need.</h2>
          <p>Research helped separate visible friction from the moments that mattered.</p>
        </div>
        <div className="research-layout">
          <ul className="research-list">
            {project.research.map((finding, index) => (
              <Reveal as="li" className="research-finding" key={finding} delay={index * 0.06}>
                <span>0{index + 1}</span>
                <p>{finding}</p>
              </Reveal>
            ))}
          </ul>
          {video && (
            <Reveal className="research-video">
              {playing ? (
                <video controls autoPlay preload="none" poster={video.poster}>
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support embedded video.
                </video>
              ) : (
                <button className="video-poster" type="button" onClick={() => setPlaying(true)}>
                  <ProjectVisual
                    label={video.label || "Research walkthrough"}
                    visualType="wireframe"
                    mockupType="laptop"
                    alt={video.posterAlt || "Placeholder poster for a research walkthrough video"}
                  />
                  <span className="video-play" aria-hidden="true">▶</span>
                  <span className="sr-only">Play research walkthrough</span>
                </button>
              )}
              <p className="image-caption">{video.caption || "A short walkthrough of the original experience."}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
