"use client";

import { useEffect, useRef, type ReactNode } from "react";

function useEntrance() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.classList.add("hero-entrance");
  }, []);

  return ref;
}

export function MinimalistHeroCopy({ children }: { children: ReactNode }) {
  const ref = useEntrance();
  return (
    <div ref={ref} className="hero-copy">
      {children}
    </div>
  );
}

export function MinimalistHeroPortrait({ children }: { children: ReactNode }) {
  const ref = useEntrance();
  return (
    <div className="hero-photo">
      <div ref={ref} className="hero-photo-image">
        {children}
      </div>
    </div>
  );
}
