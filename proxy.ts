import { NextResponse, type NextRequest } from "next/server";

// The Moonbrush holiday card lives at /moonbrush. Send "/Moonbrush" (and any
// other capitalisation) there. The exact-case check matters: Next matches
// redirect rules without regard to case, so a plain redirect rule would send
// /moonbrush to itself forever.
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, "");
  if (path !== "/moonbrush" && path.toLowerCase() === "/moonbrush") {
    const url = request.nextUrl.clone();
    url.pathname = "/moonbrush";
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/Moonbrush", "/MoonBrush", "/MOONBRUSH", "/Moonbrush/", "/MoonBrush/", "/MOONBRUSH/"],
};
