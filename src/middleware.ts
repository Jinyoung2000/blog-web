import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // /posts/write 경로 보호
  if (request.nextUrl.pathname === "/posts/write") {
    const token = request.cookies.get("auth_token")?.value;

    if (!token) {
      // 토큰이 없으면 로그인 페이지로 리다이렉트
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // TODO: JWT 토큰 검증 (Nest.js 서버와 연동)
    // 현재는 토큰 존재 여부만 확인
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/posts/write"],
};
