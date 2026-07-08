import createMiddleware from 'next-intl/middleware';
import {auth} from "@/auth";
import {NextResponse} from "next/server";
import {routing} from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

// 先经过 next-intl 语言中间件，再经过 NextAuth 鉴权中间件
export default auth((req) => {
    const isLoggedIn = !!req.auth;
    const {nextUrl} = req;

    // 受限路由（如有）未登录则跳转登录页
    const isAuthRoute = nextUrl.pathname.startsWith("/dashboard");
    if (!isLoggedIn && isAuthRoute) {
        return NextResponse.redirect(new URL("/login", nextUrl));
    }

    return intlMiddleware(req);
});

export const config = {
    // 跳过 API、Next 内部资源、静态文件以及后台 admin 路由
    matcher: ['/((?!api|_next|_vercel|admin|.*\\..*).*)']
};
