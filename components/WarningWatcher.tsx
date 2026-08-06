// components/main/WarningWatcher.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useMessages } from "@/providers/MessageProvider";
import WarningPopup from "@/components/main/WarningPopup";

const WARNING_CATEGORY = 3;

export default function WarningWatcher() {
  const ctx = useMessages();
  const [activeWarning, setActiveWarning] = useState<{
    subject: string;
    content: string;
  } | null>(null);

  // Simpan id warning yang udah pernah ditampilkan, biar nggak muncul berulang tiap polling
  const shownIdsRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    if (!ctx) return;

    const warningLinks = ctx.messages.filter(
      (link) => link.message.message_category === WARNING_CATEGORY
    );

    // Cari warning yang belum pernah ditampilkan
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