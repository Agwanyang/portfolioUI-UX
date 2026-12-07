const phrases = ["Make it happen", "Make it work", "Make it easy"];

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Make it happen. Make it work. Make it easy.">
      <div className="marquee-track" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <span className="marquee-group" key={index}>
            {phrases.map((phrase) => (
              <span className="marquee-phrase" key={phrase}>
                {phrase}<i>✳</i>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
