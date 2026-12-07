import { portfolio } from "../../data/projects.js";
import Button from "../shared/Button.jsx";
import Reveal from "../shared/Reveal.jsx";

export default function Contact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="section-container contact-inner">
        <Reveal>
          <span className="eyebrow">A good place to start · Sample contact</span>
          <h2 id="contact-title">Have a thoughtful challenge in mind?</h2>
          <p>Let’s make the next step easier for the people who use your product.</p>
          <Button href={`mailto:${portfolio.email}`} variant="light">
            Say hello <span aria-hidden="true">↗</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
