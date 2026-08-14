"use client";

import { useEffect, useRef, useMemo } from "react";
import { useMessages } from "@/providers/MessageProvider";
import { isMessageInPeriod } from "@/utils/isMessageInPeriod";

const RUNNING_TEXT_CATEGORY = 2;
const FALLBACK_TEXT =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto error non aliquam laborum eaque asperiores tempore perferendis possimus facere quo.";

export default function RunningText() {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const ctx = useMessages();

  // 1. Filter category 2 DAN masih dalam periode start_date - end_date
  const runningTextLinks = useMemo(() => {
    if (!ctx) return [];
    return ctx.messages.filter((link) => {
      const isRunningText =
        link.message.message_category === RUNNING_TEXT_CATEGORY;
      const inPeriod = isMessageInPeriod(
        link.message.start_date,
        link.message.end_date
      );
      return isRunningText && inPeriod;
    });
  }, [ctx]);

  // 2. Gabungkan content sesuai lang aktif, fallback ke lorem ipsum kalau kosong
  const text = useMemo(() => {
    if (!ctx || runningTextLinks.length === 0) return FALLBACK_TEXT;

    const joined = runningTextLinks
      .map((link) => ctx.getMessageContent(link))
      .filter(Boolean)
      .join("     •     ");

    return joined || FALLBACK_TEXT;
  }, [ctx, runningTextLinks]);

  const repeatCount = useMemo(() => {
    if (!text) return 0;
    return Math.max(4, Math.ceil(80 / text.length) * 4);
  }, [text]);

  const repeated = Array.from({ length: repeatCount });

  useEffect(() => {
    const track = trackRef.current;
    if (!track || repeated.length === 0) return;

    const speed = 0.6;
    let frameId: number;

    const step = () => {
      posRef.current -= speed;
      const resetPoint = -(track.scrollWidth / repeated.length);
      if (posRef.current <= resetPoint) posRef.current = 0;
      track.style.transform = `translateX(${posRef.current}px)`;
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [repeated.length, text]);

  if (!ctx) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-51 bg-black/40 backdrop-blur-sm text-white overflow-hidden py-[.5vw] font-primary border-t-[.1vw] border-white/20">
      <div
        ref={trackRef}
        className="whitespace-nowrap inline-flex w-max will-change-transform"
      >
        {repeated.map((_, i) => (
          <span key={i} className="text-[1vw] mx-8 inline-block">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}