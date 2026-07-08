import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
    // 支持的语言
    locales: ['zh', 'en'],
    // 默认语言
    defaultLocale: 'zh',
    // 所有语言都带URL前缀（/zh、/en）
    localePrefix: 'always'
});

export type Locale = (typeof routing.locales)[number];
