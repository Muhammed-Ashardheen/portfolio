import type { ProjectItem } from "../data/portfolioData";

interface ProjectVisualProps {
  visualKey: ProjectItem["visualKey"];
}

export function ProjectVisual({ visualKey }: ProjectVisualProps) {
  if (visualKey === "agriculture") {
    return (
      <svg viewBox="0 0 320 220" fill="none">
        <rect x="20" y="24" width="280" height="172" rx="14" fill="#18181b" />
        <path
          d="M44 152 C 92 134, 122 86, 166 102 C 208 118, 236 66, 276 58"
          stroke="#f2521d"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="166" cy="102" r="6" fill="#fff" />
        <circle cx="276" cy="58" r="5" fill="#f2521d" />
        <rect x="44" y="48" width="96" height="10" rx="5" fill="rgba(255,255,255,0.28)" />
        <rect x="44" y="66" width="58" height="7" rx="3.5" fill="rgba(255,255,255,0.14)" />
      </svg>
    );
  }

  if (visualKey === "lms") {
    return (
      <svg viewBox="0 0 320 220" fill="none">
        <rect x="20" y="24" width="280" height="172" rx="14" fill="#18181b" />
        <rect x="36" y="42" width="68" height="136" rx="8" fill="#232327" />
        <rect
          x="116"
          y="42"
          width="168"
          height="50"
          rx="8"
          fill="rgba(242,82,29,0.25)"
          stroke="#f2521d"
          strokeWidth="1.5"
        />
        <rect x="116" y="104" width="78" height="74" rx="8" fill="#232327" />
        <rect x="206" y="104" width="78" height="74" rx="8" fill="#232327" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 220" fill="none">
      <rect x="86" y="22" width="148" height="176" rx="16" fill="#18181b" />
      <rect
        x="102"
        y="38"
        width="116"
        height="36"
        rx="8"
        fill="rgba(242,82,29,0.2)"
        stroke="#f2521d"
        strokeWidth="1.5"
      />
      <rect x="102" y="86" width="24" height="22" rx="6" fill="#27272b" />
      <rect x="132" y="86" width="24" height="22" rx="6" fill="#27272b" />
      <rect x="162" y="86" width="24" height="22" rx="6" fill="#27272b" />
      <rect x="192" y="86" width="26" height="22" rx="6" fill="#f2521d" />
      <rect x="102" y="114" width="24" height="22" rx="6" fill="#27272b" />
      <rect x="132" y="114" width="24" height="22" rx="6" fill="#27272b" />
      <rect x="162" y="114" width="24" height="22" rx="6" fill="#27272b" />
      <rect x="192" y="114" width="26" height="22" rx="6" fill="#f2521d" />
      <rect x="102" y="142" width="54" height="22" rx="6" fill="#27272b" />
      <rect x="162" y="142" width="56" height="22" rx="6" fill="#fff" />
    </svg>
  );
}
