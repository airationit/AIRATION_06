import { cookies, headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import {
  createPlayStoreReferralUrl,
  isAndroidBrowser,
  isPreviewBot,
  PLAY_STORE_URL,
  recordReferralClick,
  REFERRAL_CACHE_CONTROL,
  REFERRAL_CODE_PATTERN,
  REFERRAL_VISITOR_COOKIE,
} from "@/lib/campus-referrals";

export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ code: string }> },
) {
  void _request;
  const { code } = await params;
  const userAgent = (await headers()).get("user-agent") ?? "";
  if (isPreviewBot(userAgent)) {
    return htmlResponse(renderBotPreview());
  }
  if (!REFERRAL_CODE_PATTERN.test(code)) {
    return NextResponse.redirect(PLAY_STORE_URL, {
      status: 302,
      headers: {
        "Cache-Control": REFERRAL_CACHE_CONTROL,
        "Referrer-Policy": "no-referrer",
      },
    });
  }

  const cookieStore = await cookies();
  const existingVisitorId = cookieStore.get(REFERRAL_VISITOR_COOKIE)?.value;
  const visitorId =
    existingVisitorId && /^[0-9a-f-]{36}$/i.test(existingVisitorId)
      ? existingVisitorId
      : crypto.randomUUID();
  const platform = isAndroidBrowser(userAgent) ? "android" : "web";
  const clickId = await recordReferralClick(code, visitorId, platform);
  const playStoreUrl = createPlayStoreReferralUrl(clickId, code, visitorId);

  const response = NextResponse.redirect(playStoreUrl, { status: 302 });
  setVisitorCookie(response, visitorId, visitorId !== existingVisitorId);
  response.headers.set("Cache-Control", REFERRAL_CACHE_CONTROL);
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}

function setVisitorCookie(
  response: NextResponse,
  visitorId: string,
  shouldSet: boolean,
) {
  if (!shouldSet) return;
  response.cookies.set(REFERRAL_VISITOR_COOKIE, visitorId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}

function htmlResponse(body: string) {
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": REFERRAL_CACHE_CONTROL,
      "Referrer-Policy": "no-referrer",
    },
  });
}

function renderBotPreview() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hirance - Next-Gen Swipe-Based Hiring Platform</title>
  <meta name="description" content="Discover job opportunities and connect with employers on Hirance.">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hirance">
  <meta property="og:title" content="Hirance - Next-Gen Swipe-Based Hiring Platform">
  <meta property="og:description" content="Discover job opportunities and connect with employers on Hirance.">
  <meta property="og:image" content="https://hirance.com/images/hirance-social.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Hirance - Next-Gen Swipe-Based Hiring Platform">
  <meta name="twitter:description" content="Discover job opportunities and connect with employers on Hirance.">
  <meta name="twitter:image" content="https://hirance.com/images/hirance-social.png">
</head>
<body><main><h1>Hirance</h1></main></body>
</html>`;
}
