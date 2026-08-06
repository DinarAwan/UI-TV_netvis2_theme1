import { getDevice } from "@/lib/get-device";
import { DeviceProvider } from "@/providers/DeviceProvider";
import { DpadNavigationProvider } from "@/providers/DpadNavigationProvider";
import Header from "@/components/main/Header";
import BottomMenu from "@/components/main/BottomMenu";
import RunningText from "@/components/main/RunningText";
import { MessageProvider } from "@/providers/MessageProvider";
import { getMessage } from "@/lib/get-message";
import WarningWatcher from "@/components/WarningWatcher";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ devicePath: string }>;
}) {
  const { devicePath } = await params;

  const [result, messagesRes] = await Promise.all([
    getDevice(devicePath),
    getMessage(devicePath),
  ]);

  return (
    <DeviceProvider device={result.data}>
      <MessageProvider messages={messagesRes.data} devicePath={devicePath}>
        <DpadNavigationProvider>
          <Header />
          {children}
          <BottomMenu />
          <RunningText />
          <WarningWatcher />
        </DpadNavigationProvider>
      </MessageProvider>
    </DeviceProvider>
  );
}