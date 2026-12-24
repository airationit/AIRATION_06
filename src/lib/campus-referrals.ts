// import { API_V1_URL } from "@/lib/api/client";

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.hirance";
export const REFERRAL_CODE_PATTERN = /^[a-zA-Z0-9_-]{4,24}$/;
export const REFERRAL_VISITOR_COOKIE = "hirance_referral_visitor";
export const REFERRAL_CACHE_CONTROL = "no-store, no-cache, must-revalidate";

export function isPreviewBot(userAgent: string) {
  return /WhatsApp|facebookexternalhit|TelegramBot|Slackbot|Twitterbot/i.test(
    userAgent,
  );
}

export function isAndroidBrowser(userAgent: string) {
  return /Android/i.test(userAgent) && !isPreviewBot(userAgent);
}

export function createPlayStoreReferralUrl(
  clickId: string | undefined,
  code: string,
  visitorId: string,
) {
  const referrer = clickId
    ? new URLSearchParams({
        click_id: clickId,
        referral_code: code,
        visitor_id: visitorId,
      }).toString()
    : `c=${code}`;
  return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(referrer)}`;
}

export async function recordReferralClick(
  code: string,
  visitorId: string,
  platform: "android" | "web",
) {
  try {
    const response = await fetch(
      `https://api.hirance.com/api/v1/candidate/campus-ambassador/referrals/click/`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referral_code: code,
          visitor_id: visitorId,
          event_id: crypto.randomUUID(),
          platform,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(4000),
      },
    );
    console.log("Referral click recorded:", response.status, response.statusText);
    if (!response.ok) return undefined;
    const payload: unknown = await response.json();
    if (
      typeof payload === "object" &&
      payload !== null &&
      "data" in payload &&
      typeof payload.data === "object" &&
      payload.data !== null &&
      "click_id" in payload.data &&
      typeof payload.data.click_id === "string"
    ) {
      return payload.data.click_id;
    }
  } catch {
    // The Play Store fallback still works when click tracking is unavailable.
  }
  return undefined;
}
