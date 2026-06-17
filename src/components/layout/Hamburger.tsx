"use client";

interface HamburgerProps {
  open: boolean;
  onClick: () => void;
}

export function Hamburger({ open, onClick }: HamburgerProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center rounded-full p-3 text-white hover:bg-white/10 lg:hidden touch-manipulation focus-visible:ring-2 focus-visible:ring-accent"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
    >
      <span className="flex h-5 w-5 flex-col items-center justify-between">
        <span
          className={`block h-[2px] w-full rounded-full bg-current transition-all duration-200 ${
            open ? "translate-y-[6px] rotate-45" : ""
          }`}
        />
        <span
          className={`block h-[2px] w-full rounded-full bg-current transition-all duration-200 ${
            open ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block h-[2px] w-full rounded-full bg-current transition-all duration-200 ${
            open ? "-translate-y-[6px] -rotate-45" : ""
          }`}
        />
      </span>
    </button>
  );
}
