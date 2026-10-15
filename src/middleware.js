import { NextResponse } from "next/server";

export const config = {
  matcher: "/integrations/:path*",
};

export function middleware(request) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(
    "x-createxyz-project-id",
    "f3ae4a9e-052a-48d4-984b-e9e01cf43731",
  );
  requestHeaders.set(
    "x-createxyz-project-group-id",
    "2a633024-b54e-4689-bb26-34329f0d0cd0",
  );

  request.nextUrl.href = `https://www.create.xyz/${request.nextUrl.pathname}`;

  return NextResponse.rewrite(request.nextUrl, {
    request: {
      headers: requestHeaders,
    },
  });
}
