"use client";

import { useEffect, useRef, useState } from "react";

/** Live visibility, used to pause canvases that are off screen. */
export function useOnScreen<T extends Element>(rootMargin = "100px") {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [rootMargin]);
  return [ref, visible] as const;
}
