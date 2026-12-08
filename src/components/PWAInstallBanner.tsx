import { Download, Share, WifiOff, X } from 'lucide-react';
import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { BrandLogo } from './BrandLogo';

const DISMISS_STORAGE_KEY = 'dhariga_pwa_banner_dismissed';

interface PWAInstallBannerProps {
  hasToastAbove?: boolean;
}

export function PWAInstallBanner({ hasToastAbove = false }: PWAInstallBannerProps) {
  const { canPromptNatively, isInstalled, isIOS, isOnline, promptInstall } =
    usePWAInstall();

  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(DISMISS_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [showGuideModal, setShowGuideModal] = useState(false);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const handleInstallClick = async () => {
    if (canPromptNatively) {
      const outcome = await promptInstall();
      if (outcome === 'accepted') {
        handleDismiss();
      }
      return;
    }
    setShowGuideModal(true);
  };

  return (
    <>
      {/* Subtle Offline Connectivity Banner */}
      {!isOnline && (
        <div
          role="status"
          className="sticky top-14 z-20 px-4 py-2 bg-[#222222] text-[#FAF8F5] text-[11.5px] flex items-center justify-center gap-2"
        >
          <WifiOff className="w-3.5 h-3.5 text-[#C59B5F] shrink-0" />
          <span>Offline mode — browsing cached DHARIGA collection</span>
        </div>
      )}

      {/* Sleek Dismissible Floating Install Banner (hidden once installed in standalone mode) */}
      {!isInstalled && !dismissed && (
        <div
          className={`fixed left-1/2 -translate-x-1/2 z-30 w-[calc(100%-24px)] max-w-[406px] transition-all duration-200 ${
            hasToastAbove ? 'bottom-[124px]' : 'bottom-[70px]'
          }`}
        >
          <div className="rounded-2xl bg-[#FAF8F5]/96 backdrop-blur-md border border-[#C59B5F]/50 shadow-lg px-3 py-2.5 flex items-center gap-2.5">
            <BrandLogo className="w-[34px] h-[28px] shrink-0" />

            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold text-[#222222] leading-tight truncate">
                DHARIGA Boutique App
              </p>
              <p className="text-[10.5px] text-[#222222]/60 leading-tight truncate mt-0.5">
                Faster shopping &amp; custom fit orders
              </p>
            </div>

            <button
              type="button"
              onClick={handleInstallClick}
              className="h-9 px-3 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[11.5px] font-medium inline-flex items-center gap-1.5 hover:bg-[#521423] active:scale-[0.97] transition-all whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B5F]"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.2]" />
              <span>Install DHARIGA App</span>
            </button>

            <button
              type="button"
              onClick={handleDismiss}
              className="w-8 h-8 -mr-1 rounded-full flex items-center justify-center text-[#222222]/50 hover:text-[#222222] hover:bg-[#222222]/6 transition-colors shrink-0"
              aria-label="Dismiss install banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Clean iOS Safari / Manual Install Instructions Modal */}
      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#222222]/50 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Install DHARIGA App"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full max-w-[356px] rounded-2xl bg-[#FAF8F5] border border-[#C59B5F]/40 p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <BrandLogo className="w-[36px] h-[30px] shrink-0" />
                <div>
                  <h3 className="font-serif text-[18px] font-semibold text-[#222222] leading-tight">
                    Install DHARIGA App
                  </h3>
                  <p className="text-[11px] text-[#8E6C3B] mt-0.5">
                    Wear Your Freedom
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-8 h-8 -mr-1 -mt-1 rounded-full flex items-center justify-center text-[#222222]/55 hover:bg-[#222222]/6"
                aria-label="Close install instructions"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="mt-4 rounded-xl bg-[#F2ECE3] px-3.5 py-3.5 flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#6B1D2F]/10 text-[#6B1D2F] flex items-center justify-center shrink-0 mt-0.5">
                  <Share className="w-4 h-4" />
                </span>
                <p className="text-[13px] leading-relaxed text-[#222222]">
                  Tap the Share icon below and select &apos;Add to Home Screen&apos; to install DHARIGA.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                <div className="rounded-xl bg-[#F2ECE3] px-3.5 py-3 flex items-start gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#6B1D2F]/10 text-[#6B1D2F] flex items-center justify-center shrink-0 mt-0.5">
                    <Share className="w-3.5 h-3.5" />
                  </span>
                  <div className="text-[12.5px] leading-relaxed text-[#222222]">
                    <p className="font-semibold text-[#6B1D2F] text-[11.5px]">
                      iPhone / iPad (Safari)
                    </p>
                    <p className="mt-0.5">
                      Tap the Share icon below and select &apos;Add to Home Screen&apos; to install DHARIGA.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#F2ECE3] px-3.5 py-3 flex items-start gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#6B1D2F]/10 text-[#6B1D2F] flex items-center justify-center shrink-0 mt-0.5">
                    <Download className="w-3.5 h-3.5" />
                  </span>
                  <div className="text-[12.5px] leading-relaxed text-[#222222]">
                    <p className="font-semibold text-[#6B1D2F] text-[11.5px]">
                      Android / Chrome
                    </p>
                    <p className="mt-0.5">
                      Open the browser menu (⋮) and choose &apos;Install app&apos; or &apos;Add to Home screen&apos;.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="mt-4 w-full h-11 rounded-xl bg-[#6B1D2F] text-[#FAF8F5] text-[13px] font-medium hover:bg-[#521423] transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
