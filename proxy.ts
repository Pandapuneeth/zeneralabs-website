// TEMPORARY: rewrites every page route to the prank placeholder.
// Delete this file along with app/prank to restore the normal site.
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = "/prank";
  url.search = "";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets|api|prank).*)"],
};
