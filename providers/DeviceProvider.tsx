"use client";

import {
  createContext,
  useContext,
} from "react";

const DeviceContext =
  createContext<any>(null);

export function DeviceProvider({
  children,
  device,
}: {
  children: React.ReactNode;
  device: any;
}) {
  return (
    <DeviceContext.Provider
      value={device}
    >
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevice() {
  return useContext(DeviceContext);
}