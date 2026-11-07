import { useEffect, useState } from "react";
import { X, Download } from "lucide-react";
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
    <div className="fixed bottom-20 left-4 z-40 flex flex-col items-start gap-2">
      {showIOSHelp && (
        <div className="w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-border bg-card p-3 shadow-xl relative">
          <button
            type="button"
            onClick={() => setShowIOSHelp(false)}
            className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
          <p className="text-sm font-semibold text-foreground pr-6">Install on iPhone</p>
          <p className="mt-2 text-xs text-muted-foreground">iPhone/Safari doesn't allow automatic install. Tap Share, then "Add to Home Screen".</p>
        </div>
      )}

      {canUseNativePrompt ? (
        <Button onClick={handleInstall} className="shadow-lg gap-1.5 rounded-full">
          <Download className="w-4 h-4" /> Install App
        </Button>
      ) : (
        <Button onClick={() => setShowIOSHelp((prev) => !prev)} className="shadow-lg gap-1.5 rounded-full">
          <Download className="w-4 h-4" /> Install App
        </Button>
      )}
    </div>
  );
};

export default InstallAppButton;
