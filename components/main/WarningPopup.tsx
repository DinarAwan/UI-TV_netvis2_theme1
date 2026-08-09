"use client";

import { useEffect, useRef } from "react";

interface WarningPopupProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    message?: string;
}

export default function WarningPopup({
    isOpen,
    onClose,
    title = "attention!",
    message = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum molestias maxime nesciunt pariatur, laboriosam provident dignissimos? Voluptatem rerum praesentium, impedit neque nobis, eligendi molestiae vel enim ut nam possimus ad provident aliquam ab recusandae aut. Reprehenderit, dolores. Qui, voluptates quos.",
}: WarningPopupProps) {
    const closeBtnRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isOpen) return;
        const t = setTimeout(() => closeBtnRef.current?.focus(), 50);
        return () => clearTimeout(t);
    }, [isOpen]);

    const isOkKey = (e: { key: any; keyCode: number }) =>
        e.key === "Enter" ||
        e.key === "NumpadEnter" ||
        e.key === "OK" ||
        e.key === "Escape" ||
        e.keyCode === 13;

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (isOkKey(e)) {
                e.preventDefault();
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-9999 flex flex-col items-center justify-center text-white font-primary animate-scaleUp overflow-hidden">
            {/* Layer bawah - warna gelap, mengisi seluruh area */}
            <div className="absolute inset-0 bg-[#FF1637]" />

            {/* Layer atas - warna terang, dipotong jadi segitiga kiri-atas */}
            <div
                className="absolute inset-0 bg-[#e2132f]"
                style={{
                    clipPath: "polygon(0% 0%, 100% 0%, 0% 100%)",
                }}
            />

            {/* Radial glow halus di belakang icon utama */}
            <div
                className="absolute w-[40vw] h-[40vw] rounded-full pointer-events-none"
                style={{
                    background:
                        "radial-gradient(circle, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0) 70%)",
                }}
            />

            {/* Konten utama */}
            <div className="relative flex flex-col items-center text-center px-[4vw] z-10">
                <svg
                    className="w-[10vw] h-[10vw] mb-[2vw] animate-bounce duration-500 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                    />
                </svg>

                <h1 className="text-[3vw] font-bold uppercase tracking-wide mb-[2vw] text-white">
                    {title}
                </h1>
                <p className="text-[1.4vw] font-light w-[80%] text-white">
                    {message}
                </p>
                <span className="w-[20%] h-[0.1vw] bg-white my-[2vw]"></span>
                <p className="text-[1.4vw] font-light w-[80%] text-white uppercase">
                    Luxury Resort Bali
                </p>

                <button
                    ref={closeBtnRef}
                    tabIndex={-1}
                    onClick={onClose}
                    onKeyDown={(e) => {
                        if (isOkKey(e)) {
                            e.preventDefault();
                            e.stopPropagation();
                            onClose();
                        }
                    }}
                    className="mt-[2vw] text-[1vw] bg-white/80 text-[#252525] inline-block py-[.5vw] px-[1vw] font-primary rounded-[.3vw] cursor-pointer outline-none focus-visible:ring-[.25vw] focus-visible:ring-yellow-400 transition-transform duration-150 focus-visible:scale-105"
                >
                    Press “ OK ” to close popup
                </button>
            </div>
        </div>
    );
}
