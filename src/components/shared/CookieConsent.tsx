"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import {
  CONSENT_EVENT,
  OPEN_SETTINGS_EVENT,
  parseConsent,
  readConsentRaw,
  saveConsent,
} from "@/lib/consent";

const subscribe = (onChange: () => void) => {
  window.addEventListener(CONSENT_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};
const getServerSnapshot = () => "pending";

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
    >
      Cookie Settings
    </button>
  );
}

export function CookieConsent() {
  const raw = useSyncExternalStore(subscribe, readConsentRaw, getServerSnapshot);
  const stored = raw === "pending" ? undefined : parseConsent(raw);
  const [reopened, setReopened] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const open = () => {
      setAnalytics(parseConsent(readConsentRaw())?.analytics ?? false);
      setShowDetails(true);
      setReopened(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  // `undefined` = still hydrating; `null` = no valid choice yet.
  const visible = stored === null || reopened;

  const respond = (allowAnalytics: boolean) => {
    saveConsent(allowAnalytics);
    setReopened(false);
    setShowDetails(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          role="dialog"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-[95] max-h-[90vh] overflow-y-auto border-t border-black/5 bg-white px-6 py-5 shadow-[0_-4px_24px_rgba(0,0,0,0.08)]"
        >
          <div className="container-page">
            <p className="text-sm text-gray-600">
              We only use strictly necessary storage (to remember this choice)
              unless you allow more. Nothing optional is loaded until you
              agree, and you can change your mind at any time via
              &ldquo;Cookie Settings&rdquo; in the footer. See our{" "}
              <Link
                href="/cookie-policy"
                className="focus-ring underline underline-offset-2 hover:text-secondary"
              >
                Cookie Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy-policy"
                className="focus-ring underline underline-offset-2 hover:text-secondary"
              >
                Privacy Policy
              </Link>
              .
            </p>

            {showDetails && (
              <div className="mt-4 space-y-3 rounded-card bg-gray-50 p-4 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-ink">Strictly necessary</p>
                    <p className="text-gray-600">
                      Stores your cookie choice. Always on.
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-gray-400">
                    Always active
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <label htmlFor="consent-analytics" className="font-semibold text-ink">
                      Analytics
                    </label>
                    <p className="text-gray-600">
                      Anonymous usage statistics to improve the site. Currently
                      no analytics tools are active.
                    </p>
                  </div>
                  <input
                    id="consent-analytics"
                    type="checkbox"
                    checked={analytics}
                    onChange={(e) => setAnalytics(e.target.checked)}
                    className="focus-ring mt-1 h-5 w-5 shrink-0 accent-primary"
                  />
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
              {showDetails ? (
                <Button size="md" onClick={() => respond(analytics)}>
                  Save choices
                </Button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowDetails(true)}
                  className="focus-ring min-h-[44px] rounded-btn px-4 py-2 text-sm font-medium text-gray-600 underline underline-offset-2 hover:text-ink"
                >
                  Customize
                </button>
              )}
              <Button size="md" onClick={() => respond(false)}>
                Reject non-essential
              </Button>
              <Button size="md" onClick={() => respond(true)}>
                Accept all
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
