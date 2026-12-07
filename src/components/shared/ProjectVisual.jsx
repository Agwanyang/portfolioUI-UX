import { useMemo } from "react";

const palettes = {
  reflection: ["#D8E7E1", "#91B9A6", "#263F38"],
  goals: ["#EAE5FC", "#AA99E7", "#392970"],
  plan: ["#F8E8D6", "#E6AB72", "#6F4932"],
  support: ["#DDE9D8", "#8FAF83", "#365744"],
  stories: ["#F3DFD5", "#D9947B", "#784D44"],
  give: ["#E4E3F8", "#9692D4", "#39376D"],
  echelon: ["#0C0C0C", "#F46B27", "#FFFFFF"],
  wireframe: ["#D9D9E1", "#8A8B9A", "#FFFFFF"],
};

function escapeXml(value) {
  return value.replace(/[<>&'"]/g, (character) => ({
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    "'": "&apos;",
    '"': "&quot;",
  })[character]);
}

function makeArtwork(label, visualType, mockupType) {
  const [paper, accent, ink] = palettes[visualType] || palettes.reflection;
  const safeLabel = escapeXml(label.slice(0, 30));
  const phone = mockupType === "phone";
  const width = phone ? 360 : 960;
  const height = phone ? 560 : 560;
  const x = phone ? 26 : 64;
  const contentWidth = phone ? 308 : 832;
  const background = visualType === "wireframe" ? "#22256B" : paper;
  const foreground = visualType === "wireframe" ? "#FFFFFF" : ink;
  const muted = visualType === "wireframe" ? "#B8B9D2" : ink;
  const art = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" rx="${phone ? 38 : 28}" fill="${background}"/>
      <circle cx="${phone ? 292 : 830}" cy="60" r="${phone ? 45 : 76}" fill="${accent}" opacity=".28"/>
      <rect x="${x}" y="38" width="${phone ? 46 : 54}" height="${phone ? 46 : 54}" rx="16" fill="${accent}"/>
      <circle cx="${x + (phone ? 23 : 27)}" cy="${phone ? 61 : 65}" r="${phone ? 10 : 12}" fill="#fff" opacity=".9"/>
      <rect x="${phone ? 218 : 748}" y="52" width="100" height="13" rx="6" fill="${foreground}" opacity=".13"/>
      <text x="${x}" y="${phone ? 150 : 190}" font-family="Arial,sans-serif" font-size="${phone ? 26 : 42}" font-weight="700" fill="${foreground}">${safeLabel}</text>
      <text x="${x}" y="${phone ? 181 : 226}" font-family="Arial,sans-serif" font-size="${phone ? 14 : 18}" fill="${muted}" opacity=".72">A little clarity goes a long way.</text>
      <rect x="${x}" y="${phone ? 218 : 276}" width="${contentWidth}" height="${phone ? 148 : 188}" rx="20" fill="#fff" opacity="${visualType === "wireframe" ? ".13" : ".84"}"/>
      <rect x="${x + 24}" y="${phone ? 244 : 310}" width="${phone ? 140 : 220}" height="12" rx="6" fill="${accent}" opacity=".82"/>
      <rect x="${x + 24}" y="${phone ? 272 : 342}" width="${phone ? 238 : 490}" height="9" rx="4" fill="${muted}" opacity=".15"/>
      <rect x="${x + 24}" y="${phone ? 294 : 364}" width="${phone ? 204 : 390}" height="9" rx="4" fill="${muted}" opacity=".11"/>
      <rect x="${x}" y="${phone ? 396 : 492}" width="${phone ? contentWidth : 240}" height="${phone ? 70 : 48}" rx="16" fill="${accent}"/>
      <text x="${phone ? 180 : 184}" y="${phone ? 438 : 522}" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="${visualType === "wireframe" ? "#fff" : ink}">Continue with confidence</text>
      ${phone ? "" : `<rect x="344" y="492" width="240" height="48" rx="16" fill="#fff" opacity=".8"/><rect x="624" y="492" width="240" height="48" rx="16" fill="#fff" opacity=".8"/>`}
    </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(art)}`;
}

export default function ProjectVisual({
  label = "A thoughtful digital experience",
  visualType = "reflection",
  mockupType = "laptop",
  alt,
  className = "",
  eager = false,
}) {
  const src = useMemo(
    () => makeArtwork(label, visualType, mockupType),
    [label, mockupType, visualType],
  );
  const dimensions = mockupType === "phone"
    ? { width: 360, height: 560 }
    : { width: 960, height: 560 };

  return (
    <div className={`project-visual visual-${mockupType} ${className}`}>
      {mockupType === "phone" && <span className="device-speaker" aria-hidden="true" />}
      <img
        src={src}
        alt={alt || `${label} interface concept`}
        loading={eager ? "eager" : "lazy"}
        fetchpriority={eager ? "high" : "auto"}
        decoding="async"
        width={dimensions.width}
        height={dimensions.height}
      />
      {mockupType === "laptop" && <span className="laptop-base" aria-hidden="true" />}
    </div>
  );
}
