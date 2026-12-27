/**
 * Browsers that need a different guide for installing the app.
 * inApp: a window inside Instagram and the like. none: cannot install anything.
 */
export type Browser = "ios" | "inApp" | "samsung" | "firefoxAndroid" | "android" | "edge" | "chrome" | "macSafari" | "none";

/** iPads say they are a Mac, but no Mac has a touchscreen. */
export function detectBrowser(agent: string, touchPoints: number): Browser {
  if (/Instagram|FBAN|FBAV|FB_IAB|Messenger|Snapchat|musical_ly|BytedanceWebview|TikTok|Line\/|; wv\)/.test(agent)) return "inApp";
  if (/iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && touchPoints > 1)) return "ios";
  if (/Android/.test(agent)) return /SamsungBrowser/.test(agent) ? "samsung" : /Firefox/.test(agent) ? "firefoxAndroid" : "android";
  if (/Edg\//.test(agent)) return "edge";
  if (/Chrome\//.test(agent)) return "chrome";
  return /Macintosh/.test(agent) && /Version\/.*Safari\//.test(agent) ? "macSafari" : "none";
}

/** Runs before everything else, because the browser makes its offer only once. startInstall() picks it up. */
export const catchEarlyOffer = `addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.earlyInstallPrompt=e})`;
