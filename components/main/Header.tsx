"use client"
import Image from "next/image"
import { useEffect, useState } from "react";
export default function Header() {
    // Set Time Now 
    const [time, setTime] = useState("");
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const formatter = new Intl.DateTimeFormat("en-GB", {
                timeZone: "Asia/Makassar",
                hour: "2-digit",
                minute: "2-digit",
            });

            setTime(formatter.format(now));
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);

        return () => clearInterval(interval);
    }, []);

    // Set Date Now 
    const now = new Date();

    const day = now.toLocaleDateString("en-US", { weekday: "long" });
    const date = now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });

    return (
        <>
            <header className="fixed top-0 left-0 w-full h-[9vw] z-50 py-[3vw]">
                <div className="flex justify-between items-center h-full px-[5vw]">
                    <div className="w-[20%] h-full relative">
                        <Image src="/images/logo.webp" alt="logo" fill className="object-contain invert brightness-0 w-[unset]! h-[150%]!" />
                    </div>
                    <div className="w-[50%] text-white flex justify-end items-center gap-[1.5vw] h-full">
                        <div className="font-primary flex flex-col items-end justify-center border-r border-white/50 pr-[1vw] h-full">
                            <p className="text-[1vw]">Kuta, Bali</p>
                            <div className="flex items-end gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[2.5vw] h-[2.5vw] fill-white" viewBox="0 0 256 256"><path d="M158.66,196.44l-32,48a8,8,0,1,1-13.32-8.88l32-48a8,8,0,0,1,13.32,8.88ZM231.87,87.55a76,76,0,0,0-151.78.73A8.18,8.18,0,0,1,72,96l-.6,0A8.14,8.14,0,0,1,64,87.39a92.48,92.48,0,0,1,2.33-16.51,4,4,0,0,0-5-4.78A52.09,52.09,0,0,0,24,116.36C24.2,145.07,48.12,168,76.84,168h36.21L89.34,203.56a8,8,0,0,0,13.32,8.88L132.28,168H156A76.08,76.08,0,0,0,231.87,87.55Z"></path></svg>
                                <p className="text-[1.5vw]">28&deg;</p>
                            </div>
                        </div>
                        <div className="font-primary flex flex-col items-end justify-center border-r border-white/50 pr-[1vw] h-full">
                            <p className="text-[1vw] leading-[100%]">Room</p>
                            <p className="text-[1.4vw] font-medium">1001</p>
                        </div>
                        <div className="font-primary flex flex-col items-end justify-center border-r border-white/50 pr-[1vw] h-full">
                            <p className="text-[1vw] leading-[100%]">{day}</p>
                            <p className="text-[1.4vw] font-medium">{date}</p>
                        </div>
                        <div>
                            <p className="font-secondary font-medium text-[2.5vw]">{time}</p>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}