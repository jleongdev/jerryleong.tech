"use client";
import { useEffect, useRef } from "react";

const CLICKABLE = "a, button, [role='button'], input, textarea, select, label, .cursor-pointer";

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;

    document.documentElement.classList.add("custom-cursor");

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      dot.style.transform = transform;
      ring.style.transform = transform;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      const target = e.target as Element | null;
      ring.dataset.hover = target && target.closest(CLICKABLE) ? "true" : "false";
    };

    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };


    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        data-hover="false"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 rounded-full border border-white/60 opacity-0 transition-[width,height,background-color,border-color] duration-300 ease-out data-[hover=true]:h-14 data-[hover=true]:w-14 data-[hover=true]:border-white data-[hover=true]:bg-white/10"
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-white opacity-0 shadow-[0_0_12px_4px_rgba(255,255,255,0.6)]"
      />
    </>
  );
};

export default CustomCursor;
