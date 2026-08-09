"use client";

import { useEffect, useRef, useState } from "react";
import { useMessages } from "@/providers/MessageProvider";
import WarningPopup from "@/components/main/WarningPopup";
import { isMessageInPeriod } from "@/utils/isMessageInPeriod";

const WARNING_CATEGORY = 3;

export default function WarningWatcher() {
  const ctx = useMessages();
  const [activeWarning, setActiveWarning] = useState<{
    subject: string;
    content: string;
  } | null>(null);

  const shownIdsRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    if (!ctx) return;

    const warningLinks = ctx.messages.filter((link) => {
      const isWarning = link.message.message_category === WARNING_CATEGORY;
      const inPeriod = isMessageInPeriod(
        link.message.start_date,
        link.message.end_date
      );
      return isWarning && inPeriod;
    });

    const newWarning = warningLinks.find(
      (link) => !shownIdsRef.current.has(link.message.id)
    );

    if (newWarning) {
      shownIdsRef.current.add(newWarning.message.id);

      const content = ctx.getMessageContent(newWarning) ?? "";
      setActiveWarning({
        subject: newWarning.message.subject,
        content,
      });
    }
  }, [ctx?.messages]);

  const handleClose = () => {
    setActiveWarning(null);
  };

  return (
    <WarningPopup
      isOpen={!!activeWarning}
      onClose={handleClose}
      title={activeWarning?.subject}
      message={activeWarning?.content}
    />
  );
}