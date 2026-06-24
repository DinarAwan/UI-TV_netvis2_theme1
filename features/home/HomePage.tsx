"use client";

import AdsButton from "@/components/main/AdsButton";
import GmGreeting from "@/components/main/GmGreeting";
import Image from "next/image";
import { useDevice } from "@/providers/DeviceProvider";

export default function Home() {
  const device = useDevice();

  // lang_id 13 = English, 14 = Indonesia
  const getContent = (field: string, langId: number = 13) => {
    return device?.profile?.object_contents?.find(
      (c) => c.object_field === field && c.lang_id === langId
    )?.object_value ?? null;
  };

  const greetingTitle = getContent("home_greeting_title"); 
  const greetingText  = getContent("home_greeting_text");  
  return (
    <>
      <GmGreeting />
      <AdsButton />
      <section className="aspect-video w-full bg-gray-600 relative">
        <div className="w-full h-full bg-[#252525] relative z-1">
          <Image
            src="https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
                    {greetingTitle }
                  </p>
                  <p className="font-primary text-[1.4vw] font-light">
                    {greetingText }
                  </p>
                </div>
              </div>
              <div className="w-1/2 flex flex-col items-end">
                <div className="relative aspect-square w-[8vw] overflow-hidden rounded-[.5vw]">
                  <Image src="/images/qrcode-sample.png" alt="qrcode" fill className="object-cover" />
                </div>
                <div className="font-primary text-white pt-[1vw]">
                  <p className="text-[1.2vw] leading-[120%] text-end mb-[.5vw]">
                    Scan QR Code<br />to connect Wi-Fi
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