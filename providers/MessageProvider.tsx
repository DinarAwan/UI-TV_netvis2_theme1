// providers/MessageProvider.tsx
"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useDevice } from "@/providers/DeviceProvider";
import { getLocalizedContent } from "@/utils/getLocalizedContent";

interface MessageDetail {
  id: number;
  message_id: number;
  lang_id: number;
  content: string;
}

interface MessageLink {
  id: number;
  message_id: number;
  message: {
    id: number;
    subject: string;
    message_category: number;
    start_date: string | null;
    end_date: string | null;
    is_active: number;
    details: MessageDetail[];
  };
}

interface MessageContextType {
  messages: MessageLink[];
  getMessageContent: (messageLink: MessageLink) => string | null;
}

const MessageContext = createContext<MessageContextType | null>(null);

const POLL_INTERVAL_MS = 5000; // 5 detik — sesuaikan kebutuhan

export function MessageProvider({
  children,
  messages: initialMessages,
  devicePath,
}: {
  children: React.ReactNode;
  messages: MessageLink[];
  devicePath: string;
}) {
  const deviceCtx = useDevice();
  const activeLangId = deviceCtx?.activeLangId ?? null;

  const [messages, setMessages] = useState<MessageLink[]>(initialMessages);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await fetch(`/api/messages/${encodeURIComponent(devicePath)}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const json = await res.json();
        setMessages(json.data ?? []);
      } catch (err) {
        console.error("Polling messages failed:", err);
      }
    };

    intervalRef.current = setInterval(fetchMessages, POLL_INTERVAL_MS);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [devicePath]);

  const getMessageContent = (messageLink: MessageLink): string | null => {
    return getLocalizedContent(messageLink.message.details, activeLangId);
  };

  return (
    <MessageContext.Provider value={{ messages, getMessageContent }}>
      {children}
    </MessageContext.Provider>
  );
}

export function useMessages() {
  return useContext(MessageContext);
}