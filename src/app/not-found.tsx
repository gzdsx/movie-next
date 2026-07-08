import {Metadata} from "next";
import "./[locale]/(frontend)/globals.css";

export const metadata: Metadata = {
    title: "404 - 小马影视",
    keywords: "视频,视频分享,视频播放,美剧,Netflix网剧,HBO网剧",
    description: "美剧,韩剧,日剧,泰剧,泰剧,大陆剧,全球综艺和电影第一时间为您呈现,10万+全球最新的影视作品免费在线观看.",
};

export const viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: 'cover'
}

// 根级 404：用于未匹配到任何路由（含 [locale]）的情况。
// 由于此文件位于没有根布局的「多根布局」结构中，必须自带 <html>/<body>。
export default function NotFound() {
    return (
        <html lang="zh" className="dark w-full overflow-x-hidden relative">
        <body className="bg-black text-white min-h-screen w-full flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl font-bold">404</h1>
        <p className="text-gray-400">你找的页面不存在 / Page not found</p>
        <a href="/" className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-sm">返回首页 / Back to Home</a>
        </body>
        </html>
    );
}
