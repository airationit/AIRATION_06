import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {

  return NextResponse.json(
    [
      {
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: "com.hirance",
          sha256_cert_fingerprints: [
            "E4:99:6E:72:5D:8D:BE:A3:E0:6A:BC:0C:C7:91:D8:6B:F0:20:99:B6:6B:6F:6B:FE:89:B1:6F:F1:21:A0:AC:D4",
            "D1:13:BE:86:DA:75:51:96:57:53:F6:85:81:9D:4D:2A:F6:C9:6F:02:55:44:10:B9:DC:6E:60:06:6E:F6:09:82",
            "D2:E9:33:DE:C5:E0:7B:5F:93:A5:D2:7E:D2:68:BE:2C:56:38:91:94:F9:45:84:C6:3D:4D:DF:C6:AC:11:16:45",
            "72:4A:93:C1:94:26:B7:64:D0:FB:23:31:C4:B5:85:91:D3:91:5A:FA:01:05:7F:AF:E7:D9:C2:9A:BB:FB:75:4D",
          ],
        },
      },
    ],
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "Access-Control-Allow-Origin": "*",
      },
    },
  );
}
