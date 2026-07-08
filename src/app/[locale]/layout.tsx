import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {getAlternates} from '@/i18n/alternates';
import {Metadata} from 'next';
import Script from 'next/script';
import "./(frontend)/globals.css";

export const dynamic = 'force-dynamic';

export async function generateMetadata({
                                           params
                                       }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const {locale} = await params;
    const t = await getTranslations({locale, namespace: 'common'});
    return {
        title: t('appName') + ' - ' + t('siteSlogan'),
        keywords: "视频,视频分享,视频播放,美剧,Netflix网剧,HBO网剧",
        description: "美剧,韩剧,日剧,泰剧,泰剧,大陆剧,全球综艺和电影第一时间为您呈现,10万+全球最新的影视作品免费在线观看.",
        alternates: getAlternates('/', locale)
    };
}

export default async function LocaleLayout({
                                                children,
                                                params
                                            }: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const {locale} = await params;
    if (!hasLocale(['zh', 'en'], locale)) {
        notFound();
    }
    // 启用静态渲染（如后续去掉 force-dynamic 可生效）
    setRequestLocale(locale);

    const messages = await getMessages();

    return (
        <html lang={locale} className="dark w-full overflow-x-hidden relative">
        <head>
            <Script
                src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7306822352785197"
                strategy={'lazyOnload'}
                crossOrigin="anonymous"
            />
        </head>
        <body className={`bg-black text-white min-h-screen w-full overflow-x-hidden relative overscroll-x-none`}>
        <NextIntlClientProvider messages={messages} locale={locale}>
            {children}
        </NextIntlClientProvider>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-VBSMKS0Q1P" strategy={'lazyOnload'}/>
        <Script
            id="google-analytics"
            strategy={'afterInteractive'}
            dangerouslySetInnerHTML={{
                __html:`
                 window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
    
                gtag('config', 'G-VBSMKS0Q1P');`
            }}
        />
        <Script
            id={'clarity-script'}
            strategy={'afterInteractive'}
            dangerouslySetInnerHTML={{
                __html:`
                 (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "wma3jso1hz");`
            }}
        />
        </body>
        </html>
    );
}
