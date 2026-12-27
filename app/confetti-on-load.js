"use client";

import { lazy, Suspense, useEffect, useState } from "react";

// Fica fora do JavaScript inicial: só é baixado quando a animação vai rodar.
const Confetti = lazy(() => import("react-confetti"));

export default function ConfettiOnLoad() {
  const [size, setSize] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (
      finished ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [finished]);

  if (!size || finished) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <Confetti
        width={size.width}
        height={size.height}
        numberOfPieces={400}
        recycle={false}
        onConfettiComplete={() => setFinished(true)}
        style={{ position: "fixed" }}
      />
    </Suspense>
  );
}
