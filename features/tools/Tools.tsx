"use client";

import { useEffect, useRef, useState } from "react";
import { useDpadNavigation } from "@/providers/DpadNavigationProvider";
import WarningPopup from "@/components/main/WarningPopup";

export default function ToolsComponent() {
    const [showWarning, setShowWarning] = useState(false);

    // Integrasi D-pad zone global
    const { activeZone, setZone } = useDpadNavigation();

    const switchRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (activeZone !== "content" || showWarning) return;
        const t = setTimeout(() => switchRef.current?.focus(), 50);
        return () => clearTimeout(t);
    }, [activeZone, showWarning]);

    const openWarning = () => {
        setShowWarning(true);
        setZone("modal");
    };

    const closeWarning = () => {
        setShowWarning(false);
        setZone("content");
    };

    const isOkKey = (e: { key: any; keyCode: number }) =>
        e.key === "Enter" ||
        e.key === "NumpadEnter" ||
        e.key === "OK" ||
        e.keyCode === 13;

    // Handler keyboard 
    useEffect(() => {
        if (showWarning) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (activeZone !== "content") return;

            if (e.key === "ArrowUp") {
                e.preventDefault();
                setZone("header");
                return;
            }

            if (e.key === "ArrowDown") {
                e.preventDefault();
                setZone("bottom-menu");
                return;
            }

            if (isOkKey(e)) {
                e.preventDefault();
                openWarning();
                return;
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [activeZone, showWarning]);

    return (
        <>
            <section className="aspect-video w-full bg-[#252525] relative flex items-center justify-center">
                <div className="flex flex-col items-center gap-[1.5vw]">
                    <p className="font-primary text-white uppercase text-[1.5vw]">
                        Warning Popup
                    </p>

                    <button
                        ref={switchRef}
                        tabIndex={-1}
                        role="switch"
                        aria-checked={showWarning}
                        onClick={openWarning}
                        onKeyDown={(e) => {
                            if (isOkKey(e)) {
                                e.preventDefault();
                                e.stopPropagation();
                                openWarning();
                            }
                        }}
                        className={`
                            relative w-[6vw] h-[3vw] rounded-full transition-colors duration-300
                            outline-none focus-visible:ring-[.25vw] focus-visible:ring-yellow-400
                            cursor-pointer
                            ${showWarning ? "bg-[#FF1637]" : "bg-white/20"}
                        `}
                    >
                        <span
                            className={`
                                absolute top-[.3vw] left-[.3vw] w-[2.4vw] h-[2.4vw] rounded-full bg-white
                                transition-transform duration-300
                                ${showWarning ? "translate-x-[3vw]" : "translate-x-0"}
                            `}
                        />
                    </button>

                    <p className="font-primary text-white/60 text-[1vw]">
                        {showWarning ? "Warning Popup is shown" : "Press OK to open Warning Popup"}
                    </p>
                </div>
            </section>

            <WarningPopup isOpen={showWarning} onClose={closeWarning} />
        </>
    );
}
