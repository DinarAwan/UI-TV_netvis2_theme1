"use client";

import AdsButton from "@/components/main/AdsButton";
import GmGreeting from "@/components/main/GmGreeting";
import Image from "next/image";
import { useContentSource } from "@/lib/useContentSource";
import { getValidImageUrlV2 } from "@/utils/getImageDriveUrl";
import { useSimplePageDpad } from "@/lib/useSimplePageDpad";

// Boundary D-pad (data-dpad-top-boundary) ditaruh DI DALAM <AdsButton />,
// bukan di halaman ini. Lihat AdsButton.tsx.

export default function Home() {
  const source = useContentSource();

  // Handle ArrowUp/Down saat zone === "content" untuk halaman tanpa navigasi internal
  useSimplePageDpad();

  const getContent = source?.getContent;
  const propertyName = source?.propertyName;

  const greetingTitle =
    getContent?.("home_greeting_title") || propertyName || "Welcome To The Hotel";
  const greetingText =
    getContent?.("home_greeting_text") ||
    "Welcome guest Room 1001. Hide away in spacious accommodation surrounded by lush greenery. Enjoy a more laidback pace of life while still enjoying access to Kuta and Seminyak, both a five-minute stroll along the beach in either direction.";
  const homeScreen = getContent?.("home_screen");
  const homeScreenByDrive = getValidImageUrlV2(homeScreen);

  return (
    <>
      <GmGreeting />
      <AdsButton />
      <section className="aspect-video w-full bg-gray-600 relative">
        <div className="w-full h-full bg-[#252525] relative z-1">
          <Image
            src={
              homeScreenByDrive ??
              "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2670&auto=format&fit=crop"
            }
            alt="Hero"
            fill
            className="object-cover"
          />
        </div>
        <div className="w-full h-full bg-[#252525]/70 absolute z-2 top-0 left-0 flex items-center">
          <div className="w-full h-[80%] px-[5vw] flex items-center relative">
            <div className="flex">
              <div className="w-1/2">
                <div className="text-white">
                  <p className="font-primary text-[3vw] mb-5 uppercase">
                    {greetingTitle}
                  </p>
                  <p className="font-primary text-[1.4vw] font-light">
                    {greetingText}
                  </p>
                </div>
              </div>
              <div className="w-1/2 flex flex-col items-end">
                <div className="relative aspect-square w-[8vw] overflow-hidden rounded-[.5vw]">
                  <Image
                    src="/images/qrcode-sample.png"
                    alt="qrcode"
                    fill
                    className="object-cover"
                  />
                </div>
                {/*
                  Card WiFi ini SUDAH TIDAK jadi target fokus D-pad —
                  boundary dipindah ke AdsButton (lihat AdsButton.tsx).
                */}
                <div className="font-primary text-white pt-[1vw] mb-[5vw]">
                  <p className="text-[1.2vw] leading-[120%] text-end mb-[.5vw]">
                    Scan QR Code
                    <br />
                    to connect Wi-Fi
                  </p>
                  <div className="text-[.8vw] leading-[120%] text-end border-[0.1vw] border-white/50 py-[.5vw] px-[1vw] rounded-[.3vw]">
                    <p>SSID: Luxury Hotel</p>
                    <p>Password: 12345678</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}