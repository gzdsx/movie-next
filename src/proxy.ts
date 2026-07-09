import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

// 仅做语言路由中间件；前台无需在中间件层解析 NextAuth session
// （后台 /admin 使用独立的 cookie 鉴权，登录走 /api/auth 路由处理器）。
export default createMiddleware(routing);

export const config = {
    // 跳过 API、Next 内部资源、静态文件以及后台 admin 路由
    matcher: ['/((?!api|_next|_vercel|admin|.*\\..*).*)']
};
