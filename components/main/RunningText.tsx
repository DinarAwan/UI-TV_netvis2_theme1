"use client";

import { useEffect, useRef } from "react";

export default function RunningText() {
    const trackRef = useRef<HTMLDivElement>(null);
    const posRef = useRef(0);

    const text =
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto error non aliquam laborum eaque asperiores tempore perferendis possimus facere quo.";
    const repeated = Array.from({ length: 8 });

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        const speed = 1;
        let frameId: number;

        const step = () => {
            posRef.current -= speed;

            const resetPoint = -(track.scrollWidth / repeated.length);
            if (posRef.current <= resetPoint) {
                posRef.current = 0;
            }

            track.style.transform = `translateX(${posRef.current}px)`;
            frameId = requestAnimationFrame(step);
        };

        frameId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(frameId);
    }, []);

    return (
        <div className="fixed bottom-0 left-0 right-0 z-51 bg-yellow-700 text-white overflow-hidden py-[.3vw] font-primary border-t-[.1vw] border-white/30">
            <div ref={trackRef} className="whitespace-nowrap inline-flex w-max will-change-transform">
                {repeated.map((_, i) => (
                    <span key={i} className="text-[1vw] mx-8 inline-block">
                        {text}
                    </span>
                ))}
            </div>
        </div>
    );
}