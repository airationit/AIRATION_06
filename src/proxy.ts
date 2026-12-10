import { NextResponse, type NextRequest } from "next/server";
import { REFERRAL_CACHE_CONTROL } from "@/lib/campus-referrals";

export function proxy(request: NextRequest) {
  const referralCode = request.nextUrl.searchParams.get("ref");
  const response =
    request.nextUrl.pathname === "/" && referralCode !== null
      ? NextResponse.rewrite(
          new URL(
            `/j/${encodeURIComponent(referralCode)}`,
            request.url,
          ),
        )
      : NextResponse.next();
  response.headers.set("Cache-Control", REFERRAL_CACHE_CONTROL);
  return response;
}

export const config = {
  matcher: [
    { source: "/", has: [{ type: "query", key: "ref" }] },
    "/j/:path*",
  ],
};
