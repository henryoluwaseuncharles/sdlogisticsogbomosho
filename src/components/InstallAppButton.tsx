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
  const [showHelp, setShowHelp] = useState(false);
  const [canInstallUI, setCanInstallUI] = useState(false);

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

    const checkInstallUI = () => {
      const hasManifest = !!document.querySelector('link[rel="manifest"]');
      const hasSW = "serviceWorker" in navigator;
      setCanInstallUI(hasManifest || hasSW);
    };

    checkStandaloneMode();
    detectIOS();
    checkInstallUI();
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
  const showButton = canUseNativePrompt || isIOS || canInstallUI;

  if (!showButton) {
    return null;
  }

  const helpText = isIOS
    ? 'iPhone/Safari doesn\'t allow automatic install. Tap Share, then "Add to Home Screen".'
    : canUseNativePrompt
      ? null
      : 'If your browser supports installing apps, open the browser menu (⋮) and tap "Install app" or "Add to Home screen".';

  const onInstallClick = () => {
    if (canUseNativePrompt) void handleInstall();
    else setShowHelp((prev) => !prev);
  };

  return (
    <div className="fixed bottom-20 left-4 z-40 flex flex-col items-start gap-2">
      {showHelp && helpText && (
        <div className="w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-border bg-card p-3 shadow-xl relative">
          <button
            type="button"
            onClick={() => setShowHelp(false)}
            className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
          <p className="text-sm font-semibold text-foreground pr-6">Install App</p>
          <p className="mt-2 text-xs text-muted-foreground">{helpText}</p>
        </div>
      )}

      <Button onClick={onInstallClick} className="shadow-lg gap-1.5 rounded-full">
        <Download className="w-4 h-4" /> Install App
      </Button>
    </div>
  );
};

export default InstallAppButton;
