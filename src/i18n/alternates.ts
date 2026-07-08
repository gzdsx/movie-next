import {routing} from './routing';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.xiaomavv.com';

/**
 * 根据「不含语言前缀」的路径构建 hreflang / canonical 元数据。
 * @param pathWithoutLocale 例如 '/film'、'/video/abc'，首页传 '/'
 * @param locale 当前语言
 */
export function getAlternates(pathWithoutLocale: string, locale: string) {
    const clean = pathWithoutLocale === '/' ? '' : pathWithoutLocale;

    const languages: Record<string, string> = {};
    for (const l of routing.locales) {
        languages[l] = `${SITE_URL}/${l}${clean}`;
    }
    // x-default 指向默认语言
    languages['x-default'] = `${SITE_URL}/${routing.defaultLocale}${clean}`;

    return {
        canonical: `${SITE_URL}/${locale}${clean}`,
        languages,
    };
}
