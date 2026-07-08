import {createNavigation} from 'next-intl/navigation';
import {routing} from './routing';

// 带语言前缀的导航 API，供前台组件使用（自动拼接 /zh、/en）
export const {Link, redirect, usePathname, useRouter, getPathname} =
    createNavigation(routing);
