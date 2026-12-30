interface TechBrandIconProps {
  name: string;
}

/**
 * Crisp inline brand-colored SVG icons (15px) for About section tech stack pills.
 * Keeps zero external image risk and minimal bundle weight.
 */
export function TechBrandIcon({ name }: TechBrandIconProps) {
  const key = name.toLowerCase();

  if (key.includes("flutter")) {
    return (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M14.314 2L3.5 12.814l3.314 3.314L20.942 2h-6.628z" fill="#54C5F8" />
        <path d="M14.314 11.456L8.47 17.3l3.314 3.314 2.53-2.53 5.628-6.628h-5.628z" fill="#54C5F8" />
        <path d="M11.784 20.614L14.314 23h6.628l-5.844-5.686-3.314 3.3z" fill="#01579B" />
        <path d="M8.47 17.3l3.314-3.314 3.314 3.314-3.314 3.314L8.47 17.3z" fill="#29B6F6" />
      </svg>
    );
  }

  if (key.includes("react")) {
    return (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#61DAFB" strokeWidth="1.35" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.7"
          stroke="#61DAFB"
          strokeWidth="1.35"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.7"
          stroke="#61DAFB"
          strokeWidth="1.35"
          transform="rotate(120 12 12)"
        />
      </svg>
    );
  }

  if (key.includes("yolo") || key.includes("tflite") || key.includes("ai")) {
    return (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M12 2.5L3.5 7.4v3.4l5.8-3.35V21l2.7 1.55 2.7-1.55v-5.7l3.1 1.8v-3.25l-3.1-1.8V7.45L20.5 10.8V7.4L12 2.5z"
          fill="#FF6F00"
        />
      </svg>
    );
  }

  if (key.includes("postgres")) {
    return (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <ellipse cx="12" cy="6.2" rx="7.5" ry="3.2" fill="#4169E1" fillOpacity="0.3" stroke="#6495ED" strokeWidth="1.4" />
        <path d="M4.5 6.2v5.4c0 1.77 3.36 3.2 7.5 3.2s7.5-1.43 7.5-3.2V6.2" stroke="#6495ED" strokeWidth="1.4" />
        <path d="M4.5 11.6v5.7c0 1.77 3.36 3.2 7.5 3.2s7.5-1.43 7.5-3.2v-5.7" stroke="#6495ED" strokeWidth="1.4" />
      </svg>
    );
  }

  if (key.includes("figma") || key.includes("ui/ux")) {
    return (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M8.5 2H12v6.6H8.5a3.3 3.3 0 110-6.6z" fill="#F24E1E" />
        <path d="M12 2h3.5a3.3 3.3 0 110 6.6H12V2z" fill="#FF7262" />
        <path d="M12 11.9a3.3 3.3 0 116.6 0 3.3 3.3 0 01-6.6 0z" fill="#1ABCFE" />
        <path d="M5.2 11.9a3.3 3.3 0 013.3-3.3H12v6.6H8.5a3.3 3.3 0 01-3.3-3.3z" fill="#A259FF" />
        <path d="M5.2 18.5a3.3 3.3 0 013.3-3.3H12v3.3a3.3 3.3 0 11-6.8 0z" fill="#0ACF83" />
      </svg>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400"
    />
  );
}
