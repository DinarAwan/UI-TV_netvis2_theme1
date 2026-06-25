"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function InternationalTimeContent() {
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setNow(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const getTime = (timeZone: string) =>
        new Intl.DateTimeFormat("en-US", {
            timeZone,
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        }).format(now);

    const getDay = (timeZone: string) =>
        new Intl.DateTimeFormat("en-US", {
            timeZone,
            weekday: "long",
        }).format(now);

    const getDate = (timeZone: string) =>
        new Intl.DateTimeFormat("en-US", {
            timeZone,
            month: "short",
            day: "numeric",
            year: "numeric",
        }).format(now);

    return (
        <>
            <section className="aspect-video w-full bg-gray-600 relative">
                <div className="absolute top-0 left-0 w-full h-[18vw] bg-[linear-gradient(180deg,rgba(37,37,37,1)_0%,rgba(37,37,37,0)_100%)] z-3"></div>
                <div className="absolute bottom-0 left-0 w-full h-[10vw] bg-[linear-gradient(0deg,rgba(37,37,37,1)_0%,rgba(37,37,37,0)_100%)] z-3"></div>

                <div className="h-full w-full flex">

                    {/* Bali */}
                    <div className="w-[calc(100%/6)] h-full bg-[#252525] relative">
                        <Image src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" fill className="object-cover object-center" />
                        <div className="absolute top-0 left-0 bottom-0 right-0 bg-[#252525]/50 flex items-center justify-center">
                            <div className="text-center font-primary text-white">
                                <p className="text-[1.5vw] uppercase">Bali</p>
                                <p className="text-[2.5vw] uppercase">{getTime("Asia/Makassar")}</p>
                                <p className="text-[1vw] uppercase leading-[130%]">
                                    {getDay("Asia/Makassar")}
                                    <br />
                                    <span className="text-[1.5vw]">
                                        {getDate("Asia/Makassar")}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Tokyo */}
                    <div className="w-[calc(100%/6)] h-full bg-[#252525] relative">
                        <Image src="https://images.unsplash.com/photo-1584660470766-20ac1a28c7fe?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" fill className="object-cover object-center" />
                        <div className="absolute top-0 left-0 bottom-0 right-0 bg-[#252525]/50 flex items-center justify-center">
                            <div className="text-center font-primary text-white">
                                <p className="text-[1.5vw] uppercase">Tokyo</p>
                                <p className="text-[2.5vw] uppercase">{getTime("Asia/Tokyo")}</p>
                                <p className="text-[1vw] uppercase leading-[130%]">
                                    {getDay("Asia/Tokyo")}
                                    <br />
                                    <span className="text-[1.5vw]">
                                        {getDate("Asia/Tokyo")}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Beijing */}
                    <div className="w-[calc(100%/6)] h-full bg-[#252525] relative">
                        <Image src="https://images.unsplash.com/photo-1603120527222-33f28c2ce89e?q=80&w=754&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" fill className="object-cover object-center" />
                        <div className="absolute top-0 left-0 bottom-0 right-0 bg-[#252525]/50 flex items-center justify-center">
                            <div className="text-center font-primary text-white">
                                <p className="text-[1.5vw] uppercase">Beijing</p>
                                <p className="text-[2.5vw] uppercase">{getTime("Asia/Shanghai")}</p>
                                <p className="text-[1vw] uppercase leading-[130%]">
                                    {getDay("Asia/Shanghai")}
                                    <br />
                                    <span className="text-[1.5vw]">
                                        {getDate("Asia/Shanghai")}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Paris */}
                    <div className="w-[calc(100%/6)] h-full bg-[#252525] relative">
                        <Image src="https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" fill className="object-cover object-center" />
                        <div className="absolute top-0 left-0 bottom-0 right-0 bg-[#252525]/50 flex items-center justify-center">
                            <div className="text-center font-primary text-white">
                                <p className="text-[1.5vw] uppercase">Paris</p>
                                <p className="text-[2.5vw] uppercase">{getTime("Europe/Paris")}</p>
                                <p className="text-[1vw] uppercase leading-[130%]">
                                    {getDay("Europe/Paris")}
                                    <br />
                                    <span className="text-[1.5vw]">
                                        {getDate("Europe/Paris")}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Sydney */}
                    <div className="w-[calc(100%/6)] h-full bg-[#252525] relative">
                        <Image src="https://images.unsplash.com/photo-1709747373425-ac0312b95df2?q=80&w=536&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" fill className="object-cover object-center" />
                        <div className="absolute top-0 left-0 bottom-0 right-0 bg-[#252525]/50 flex items-center justify-center">
                            <div className="text-center font-primary text-white">
                                <p className="text-[1.5vw] uppercase">Sydney</p>
                                <p className="text-[2.5vw] uppercase">{getTime("Australia/Sydney")}</p>
                                <p className="text-[1vw] uppercase leading-[130%]">
                                    {getDay("Australia/Sydney")}
                                    <br />
                                    <span className="text-[1.5vw]">
                                        {getDate("Australia/Sydney")}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* New York */}
                    <div className="w-[calc(100%/6)] h-full bg-[#252525] relative">
                        <Image src="https://images.unsplash.com/photo-1524099163253-32b7f0256868?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" fill className="object-cover object-center" />
                        <div className="absolute top-0 left-0 bottom-0 right-0 bg-[#252525]/50 flex items-center justify-center">
                            <div className="text-center font-primary text-white">
                                <p className="text-[1.5vw] uppercase">New York</p>
                                <p className="text-[2.5vw] uppercase">{getTime("America/New_York")}</p>
                                <p className="text-[1vw] uppercase leading-[130%]">
                                    {getDay("America/New_York")}
                                    <br />
                                    <span className="text-[1.5vw]">
                                        {getDate("America/New_York")}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
}