"use client";

import { useContext, useMemo } from "react";
import { DeviceContext } from "@/providers/DeviceProvider";
import { ProfileContext } from "@/providers/ProfileProvider";
import { Lang, ObjectProfile, ObjectContent } from "@/types/object";

type ContentSource = {
  origin: "device" | "profile";
  propertyName: string | null;
  latitude: number | null;
  longitude: number | null;
  // Cuma keisi kalau origin === "device" (device beneran nempel ke kamar).
  // Di mode profile (preview theme) ini null — komponen yang nentuin fallback tampilannya.
  roomName: string | null;
  langs: Lang[];
  activeLangId: number | null;
  setActiveLangId: (id: number) => void;
  getContent: (field: string) => string | null;
  // Menu tree (Home, Hotel Info, Facilities, dst)
  objectProfiles: ObjectProfile[];
  // Raw object_contents, SUDAH difilter ikut activeLangId aktif.
  // Dipakai untuk field yang berulang/dinamis (mis. transport_image_1, _2, _3)
  // yang nggak bisa di-handle getContent() karena itu cuma buat 1 field = 1 value.
  objectContents: ObjectContent[];
};

/**
 * Satu hook buat SEMUA halaman & komponen (Home, Header, Transport, menu lain).
 *
 * Route /app/[path]  -> DeviceProvider aktif  -> origin: "device"
 * Route /prev/[path] -> ProfileProvider aktif -> origin: "profile"
 *
 * Pakai useContext mentah (bukan useDevice()/useProfile()) supaya kalau
 * salah satu provider nggak ke-mount di route ini, hasilnya null —
 * bukan throw / baca context yang salah.
 */
export function useContentSource(): ContentSource | null {
  const deviceCtx = useContext(DeviceContext);
  const profileCtx = useContext(ProfileContext);

  return useMemo(() => {
    if (deviceCtx) {
      const activeLangId = deviceCtx.activeLangId;
      const rawContents: ObjectContent[] =
        deviceCtx.device?.profile?.object_contents ?? [];

      return {
        origin: "device" as const,
        propertyName: deviceCtx.device?.property?.name ?? null,
        latitude: deviceCtx.device?.property?.latitude
          ? Number(deviceCtx.device.property.latitude)
          : null,
        longitude: deviceCtx.device?.property?.longitude
          ? Number(deviceCtx.device.property.longitude)
          : null,
        roomName: deviceCtx.device?.room?.name ?? null,
        langs: deviceCtx.langs,
        activeLangId,
        setActiveLangId: deviceCtx.setActiveLangId,
        getContent: deviceCtx.getContent,
        objectProfiles: deviceCtx.device?.profile?.object_profiles ?? [],
        objectContents: rawContents.filter((c) => c.lang_id === activeLangId),
      };
    }

    if (profileCtx) {
      const activeLangId = profileCtx.activeLangId;
      const rawContents: ObjectContent[] =
        profileCtx.profile?.object_contents ?? [];

      return {
        origin: "profile" as const,
        propertyName: profileCtx.profile?.property?.name ?? null,
        latitude: profileCtx.profile?.property?.latitude
          ? Number(profileCtx.profile.property.latitude)
          : null,
        longitude: profileCtx.profile?.property?.longitude
          ? Number(profileCtx.profile.property.longitude)
          : null,
        roomName: null, // profile = preview theme, belum tentu ada kamar
        langs: profileCtx.langs,
        activeLangId,
        setActiveLangId: profileCtx.setActiveLangId,
        getContent: profileCtx.getContent,
        objectProfiles: profileCtx.profile?.object_profiles ?? [],
        objectContents: rawContents.filter((c) => c.lang_id === activeLangId),
      };
    }

    return null;
  }, [deviceCtx, profileCtx]);
}