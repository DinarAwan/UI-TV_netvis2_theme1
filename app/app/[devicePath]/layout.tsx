import { getDevice } from "@/lib/get-device";
import { DeviceProvider } from "@/providers/DeviceProvider";
import { DpadNavigationProvider } from "@/providers/DpadNavigationProvider";
import Header from "@/components/main/Header";
import BottomMenu from "@/components/main/BottomMenu";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{
    devicePath: string;
  }>;
}) {
  const { devicePath } =
    await params;

  const result =
    await getDevice(devicePath);

  return (
    <DeviceProvider
      device={result.data}
    >
      <DpadNavigationProvider>
        <Header />
        {children}
        <BottomMenu />
      </DpadNavigationProvider>
    </DeviceProvider>
  );
}