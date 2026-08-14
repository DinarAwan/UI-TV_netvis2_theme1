import { DeviceProvider } from "@/providers/DeviceProvider";
import { DpadNavigationProvider } from "@/providers/DpadNavigationProvider";
import Header from "@/components/main/Header";
import BottomMenu from "@/components/main/BottomMenu";
import RunningText from "@/components/main/RunningText";
import { MessageProvider } from "@/providers/MessageProvider";
import { getMessage } from "@/lib/get-message";
import WarningWatcher from "@/components/WarningWatcher";
import { getProfile } from "@/lib/get-profile";
import PrevBottomMenu from "@/components/main/PrevBottomMenu";
import { ProfileProvider } from "@/providers/ProfileProvider";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ profilePath: string }>;
}) {
  const { profilePath } = await params;

  const [result, messagesRes] = await Promise.all([
    getProfile(profilePath),
    getMessage(profilePath),
  ]);

  return (
    <ProfileProvider profile={result.data}>
      <MessageProvider messages={messagesRes.data} devicePath={profilePath}>
        <DpadNavigationProvider>
          <Header />
          {children}
          <PrevBottomMenu />
          <RunningText />
          <WarningWatcher />
        </DpadNavigationProvider>
      </MessageProvider>
    </ProfileProvider>
  );
}