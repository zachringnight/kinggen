import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const user = process.env.BASIC_AUTH_USER;
  const pass = process.env.BASIC_AUTH_PASS;

  // Only enforce basic auth if credentials are configured
  if (!user || !pass) {
    return NextResponse.next();
  }

  const basicAuth = request.headers.get("authorization");

  if (!basicAuth) {
    return new NextResponse("Auth Required", {
      status: 401,
      headers: { "WWW-Authenticate": "Basic realm=\"Secure Area\"" },
    });
  }

  // Decode base64 credentials
  const [scheme, encoded] = basicAuth.split(" ");
  if (scheme !== "Basic" || !encoded) {
    return new NextResponse("Invalid authorization header", { status: 400 });
  }

  const buff = Buffer.from(encoded, "base64");
  const [name, password] = buff.toString().split(":");

  if (name === user && password === pass) {
    return NextResponse.next();
  }

  return new NextResponse("Invalid credentials", {
    status: 401,
    headers: { "WWW-Authenticate": "Basic realm=\"Secure Area\"" },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
