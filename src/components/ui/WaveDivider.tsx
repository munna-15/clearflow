type WaveDividerProps = {
  /** Background class of the section above, e.g. "bg-navy". */
  from: string;
  /** Text color class matching the section below, e.g. "text-white". */
  to: string;
  flip?: boolean;
};

/**
 * A soft wave between two sections. Decorative only.
 * Pass full class names so Tailwind can detect them.
 */
export function WaveDivider({ from, to, flip = false }: WaveDividerProps) {
  return (
    <div aria-hidden className={`${from} leading-[0]`}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        fill="currentColor"
        className={`block h-8 w-full sm:h-14 lg:h-20 ${to} ${flip ? "-scale-x-100" : ""}`}
      >
        <path d="M0 80L0 46C200 6 380 4 600 28C820 52 1020 62 1200 40C1300 28 1380 16 1440 24L1440 80Z" />
      </svg>
    </div>
  );
}
