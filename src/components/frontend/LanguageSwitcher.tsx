'use client';

import {Dropdown, Button} from 'antd';
import {GlobalOutlined, DownOutlined} from '@ant-design/icons';
import {useLocale} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';
import {useSearchParams} from 'next/navigation';
import {routing} from '@/i18n/routing';
import type {MenuProps} from 'antd';

export default function LanguageSwitcher() {
    const locale = useLocale();
    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();

    const onChange = (next: string) => {
        // 保留当前路径与查询参数，仅切换语言前缀
        const query = Object.fromEntries(searchParams.entries());
        router.replace({pathname, query}, {locale: next});
    };

    const items: MenuProps['items'] = routing.locales.map((l) => ({
        key: l,
        label: l === 'zh' ? '简体中文' : 'English',
        onClick: () => onChange(l),
    }));

    return (
        <Dropdown menu={{items}} trigger={['click']} placement="bottomRight">
            <Button
                type="text"
                icon={<GlobalOutlined/>}
                className="flex items-center gap-1"
                style={{color: '#d1d5db'}}
            >
                {locale === 'zh' ? '简体中文' : 'English'}
                <DownOutlined style={{fontSize: 10}}/>
            </Button>
        </Dropdown>
    );
}
