# MovieHub 国际化 (i18n) 实现文档

## 概述

本项目使用 **next-intl** 实现前台国际化，支持中文（简体）和英文两种语言，采用 **基于路由的语言前缀** 方案（`/zh`、`/en`）。后台管理仍使用独立的 `BackendLocaleContext`（Custom Context）方案，不参与路由语言切换。

## 技术栈

- **i18n 框架**: [next-intl](https://next-intl-docs.vercel.app/) v4
- **支持语言**:
  - 中文（简体）- `zh`
  - English - `en`
- **默认语言**: 中文（简体）
- **URL 策略**: `localePrefix: 'always'`（所有语言都带前缀，如 `/zh`、`/en`）
- **渲染**: 服务端组件用 `getTranslations`，客户端组件用 `useTranslations`

## 文件结构

```
movie-next/
├── messages/                          # 翻译文件目录（位于 src/messages）
│   ├── zh.json                        # 中文翻译
│   └── en.json                        # 英文翻译
├── src/
│   ├── i18n/
│   │   ├── routing.ts                 # 语言定义（locales / defaultLocale / localePrefix）
│   │   ├── navigation.ts              # 带语言前缀的 Link / useRouter / usePathname
│   │   ├── request.ts                 # 根据 [locale] 段加载对应 messages
│   │   └── alternates.ts              # 生成 hreflang / canonical 元数据
│   ├── proxy.ts                       # 中间件：next-intl + NextAuth 合并
│   ├── middleware 逻辑                # 见 proxy.ts（Next.js 16 不允许单独的 middleware.ts）
│   ├── components/
│   │   ├── frontend/
│   │   │   └── LanguageSwitcher.tsx   # 前台语言切换（antd Dropdown）
│   │   ├── Navbar.tsx                 # 导航栏（集成 LanguageSwitcher，位于搜索框后）
│   │   ├── NavMobile.tsx              # 移动端导航
│   │   └── Footer.tsx                 # 页脚
│   └── app/
│       ├── [locale]/                  # 前台路由（带语言前缀）
│       │   ├── layout.tsx             # 前台根布局（<html lang>、NextIntlClientProvider、默认 metadata/alternates）
│       │   ├── not-found.tsx          # 前台 404（已本地化）
│       │   └── (frontend)/
│       │       ├── layout.tsx         # 前台页面 chrome（Navbar / Footer）
│       │       ├── page.tsx           # 首页 /
│       │       ├── film|tv|variety|anime|documentary|match/page.tsx
│       │       ├── search/page.tsx
│       │       ├── login|register/page.tsx
│       │       └── video/[vid]/page.tsx
│       ├── (backend)/                 # 后台路由（无语言前缀，使用 BackendLocaleContext）
│       └── not-found.tsx              # 根级 404（自带 <html>，多根布局所需）
```

## 工作原理

### 1. 语言路由（`src/i18n/routing.ts`）

```ts
import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
    locales: ['zh', 'en'],
    defaultLocale: 'zh',
    localePrefix: 'always'   // /zh、/en 都带前缀
});
```

### 2. 中间件（`src/proxy.ts`）

next-intl 中间件负责根据 URL 前缀解析语言，并把不带前缀的访问重定向到默认语言（例如 `/` → `/zh`）。由于本项目同时需要 NextAuth 鉴权，两者合并在 `proxy.ts` 中：

```ts
import createMiddleware from 'next-intl/middleware';
import {auth} from "@/auth";
import {routing} from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export default auth((req) => intlMiddleware(req));

export const config = {
    // 跳过 API、Next 内部资源、静态文件以及后台 admin 路由
    matcher: ['/((?!api|_next|_vercel|admin|.*\\..*).*)']
};
```

> 注意：Next.js 16 在检测到 `proxy.ts` 时不允许再存在单独的 `middleware.ts`，因此全部逻辑都放在 `proxy.ts`。

### 3. 请求配置（`src/i18n/request.ts`）

```ts
import {getRequestConfig} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {routing} from './routing';

export default getRequestConfig(async ({requestLocale}) => {
    const requested = await requestLocale;
    const locale = hasLocale(routing.locales, requested)
        ? requested
        : routing.defaultLocale;

    return {
        locale,
        messages: (await import(`../messages/${locale}.json`)).default
    };
});
```

`next.config.ts` 中已通过 `createNextIntlPlugin()` 加载该配置。

### 4. 前台根布局（`src/app/[locale]/layout.tsx`）

- 从 `params` 读取 `locale`，校验后调用 `setRequestLocale(locale)`
- 通过 `getMessages()` 取得翻译，传入 `<NextIntlClientProvider messages={messages} locale={locale}>`
- 设置 `<html lang={locale}>`
- 默认 metadata（标题、keywords、description）以及 `alternates`（hreflang / canonical）

## 使用方法

### 1. 服务端组件（`getTranslations`）

列表页、详情页等异步服务端组件使用：

```tsx
import {getTranslations} from 'next-intl/server';

export default async function Page() {
    const t = await getTranslations('filter');
    return <h2>{t('recentUpdates')}</h2>;
}
```

`generateMetadata` 中也使用 `getTranslations({locale, namespace})`：

```tsx
export async function generateMetadata({params}: { params: Promise<{locale: string}> }) {
    const {locale} = await params;
    const t = await getTranslations({locale, namespace: 'meta'});
    return {title: `${t('film')} - ${t('home')}`};
}
```

### 2. 客户端组件（`useTranslations`）

带 `'use client'` 的组件（Navbar、Footer、筛选器等）使用：

```tsx
'use client';
import {useTranslations} from 'next-intl';

export default function Navbar() {
    const t = useTranslations('nav');
    return <span>{t('home')}</span>;   // 中文：首页，英文：Home
}
```

### 3. 内部链接（`next-intl` 的 `Link`）

所有指向前台内部页面的链接应使用 `src/i18n/navigation` 中的 `Link`，它会自动拼接当前语言前缀：

```tsx
import {Link} from '@/i18n/navigation';

<Link href="/film">…</Link>   // 渲染为 /zh/film 或 /en/film
```

需要带查询参数时：

```tsx
<Link href={{pathname: '/search', query: {q, orderby: 'views'}}}>…</Link>
```

### 4. 语言切换器

`src/components/frontend/LanguageSwitcher.tsx` 使用 antd `Dropdown` 实现（位于导航栏搜索框之后）。切换时保留当前路径与查询参数，仅改变语言前缀：

```tsx
const query = Object.fromEntries(searchParams.entries());
router.replace({pathname, query}, {locale: next});
```

## hreflang / canonical

`src/i18n/alternates.ts` 提供 `getAlternates(pathWithoutLocale, locale)`，在 `generateMetadata` 中返回：

- `canonical`：当前语言对应的绝对 URL
- `languages`：每个语言的 `hreflang` alternate，外加 `x-default`（指向默认语言）

基础域名取自环境变量 `NEXT_PUBLIC_SITE_URL`，未设置时回退为 `https://www.xiaomavv.com`。

示例输出（`/zh/film`）：

```html
<link rel="alternate" hrefLang="zh" href="https://www.xiaomavv.com/zh/film"/>
<link rel="alternate" hrefLang="en" href="https://www.xiaomavv.com/en/film"/>
<link rel="alternate" hrefLang="x-default" href="https://www.xiaomavv.com/zh/film"/>
<link rel="canonical" href="https://www.xiaomavv.com/zh/film"/>
```

## 翻译模块

翻译文件采用嵌套 JSON 结构，按功能模块划分（`common`、`nav`、`home`、`movie`、`user`、`comment`、`admin`、`category`、`analytics`、`settings`、`filter`、`searchPage`、`auth`、`video`、`footer`、`meta` 等）。

### 查看完整翻译

- 中文翻译: `src/messages/zh.json`
- 英文翻译: `src/messages/en.json`

## 添加新翻译

### 1. 编辑翻译文件（两个都要改，结构保持一致）

在 `src/messages/zh.json` 和 `src/messages/en.json` 中添加：

```json
{
  "myModule": {
    "key1": "中文文本",
    "key2": "另一个文本"
  }
}
```

### 2. 在组件中使用

```tsx
// 服务端组件
const t = await getTranslations('myModule');
<div>{t('key1')}</div>

// 客户端组件
const {t} = useTranslations('myModule');
<div>{t('key1')}</div>
```

### 3. 缺失键的处理

若翻译键不存在，`next-intl` 会抛出错误（开发环境）并把键名作为回退文本输出，同时在控制台告警。请保持 `zh.json` 与 `en.json` 结构一致。

## 添加新语言

### 1. 更新路由定义

`src/i18n/routing.ts`：

```ts
export const routing = defineRouting({
    locales: ['zh', 'en', 'ja'],
    defaultLocale: 'zh',
    localePrefix: 'always'
});
```

### 2. 创建翻译文件

创建 `src/messages/ja.json`，结构与 `zh.json` / `en.json` 保持一致。

### 3. 更新语言切换器

`src/components/frontend/LanguageSwitcher.tsx` 中的选项由 `routing.locales` 自动生成，无需额外改动（如需自定义显示名，调整 `options` 映射即可）。

## 注意事项

### 1. 服务端 / 客户端区分

- 服务端组件用 `getTranslations`（异步、`await`）
- 客户端组件（`'use client'`）用 `useTranslations`
- 不要在服务端组件直接调用 `useTranslations`

### 2. 地区 / 类型等分类值

筛选器（地区、类型、赛事等）的选项值直接作为查询参数传给后端 API，目前保留为后端数据中的原始字符串（中文）。分类的**标题**与「全部」已翻译；如需将分类选项也本地化，需要建立数据值到翻译键的映射。

### 3. 后台（admin）不参与路由语言切换

后台位于 `/admin`，使用独立的 `src/contexts/BackendLocaleContext.tsx`（`BackendLocaleProvider` + `useTranslations`），与前端 next-intl 互不影响。中间件已通过 matcher 排除 `/admin`。

### 4. 本地化 404

- `src/app/[locale]/not-found.tsx`：匹配到 `[locale]` 但无对应页面时（已本地化）
- `src/app/not-found.tsx`：未匹配任何路由时的根级 404，自带 `<html>`，用于「多根布局」场景

## 调试

- 访问 `/` 会被重定向到 `/zh`；手动访问 `/en` 可切换为英文
- 点击导航栏搜索框后的语言下拉即可即时切换（保留当前路径与查询参数）
- 查看页面源码中的 `<link rel="alternate" hreflang=...>` 确认 hreflang 是否正确

---

最后更新时间：2026-07-09
