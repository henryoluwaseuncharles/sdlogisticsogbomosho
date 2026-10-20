import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const InstallAppButton = () => {
  const [installPromptEvent, setInstallPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSHelp, setShowIOSHelp] = useState(false);

  useEffect(() => {
    const checkStandaloneMode = () => {
      const standaloneDisplayMode = window.matchMedia("(display-mode: standalone)").matches;
      const standaloneIOS = "standalone" in navigator && (navigator as Navigator & { standalone?: boolean }).standalone;
      setIsStandalone(Boolean(standaloneDisplayMode || standaloneIOS));
    };

    const detectIOS = () => {
      const ua = window.navigator.userAgent;
      const iPhoneOrIPad = /iPad|iPhone|iPod/.test(ua);
      const iPadOSDesktopUA = window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1;
      setIsIOS(iPhoneOrIPad || iPadOSDesktopUA);
    };

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPromptEvent(event as BeforeInstallPromptEvent);
    };

    checkStandaloneMode();
    detectIOS();
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", checkStandaloneMode);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", checkStandaloneMode);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPromptEvent) {
      return;
    }

    await installPromptEvent.prompt();
    await installPromptEvent.userChoice;
    setInstallPromptEvent(null);
  };

  if (isStandalone) {
    return null;
  }

  const canUseNativePrompt = !!installPromptEvent;
  const showIOSInstallButton = isIOS && !canUseNativePrompt;

  if (!canUseNativePrompt && !showIOSInstallButton) {
    return null;
  }

  return (
    <div className="fixed bottom-20 right-4 z-50 flex flex-col items-end gap-2">
      {showIOSHelp && (
        <div className="w-[min(22rem,calc(100vw-2rem))] rounded-xl border border-border bg-card p-3 shadow-xl">
          <p className="text-sm font-semibold text-foreground">Add SD Logistics to your iPhone home screen</p>
          <p className="mt-2 text-xs text-muted-foreground">1. Tap the Share icon in Safari.</p>
          <p className="text-xs text-muted-foreground">2. Scroll and tap "Add to Home Screen".</p>
          <p className="text-xs text-muted-foreground">3. Tap "Add".</p>
        </div>
      )}

      {canUseNativePrompt ? (
        <Button onClick={handleInstall} className="shadow-lg">
          Install App
        </Button>
      ) : (
        <Button onClick={() => setShowIOSHelp((prev) => !prev)} className="shadow-lg">
          Add to Home Screen
        </Button>
      )}
    </div>
  );
};

export default InstallAppButton;
