'use client';

import {Link} from '@/i18n/navigation';
import {useTranslations} from 'next-intl';
import {Mail} from 'lucide-react';

export default function Footer() {
    const t = useTranslations('footer');
    const tn = useTranslations('nav');

    return (
        <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {/* 品牌信息 */}
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-white text-xl font-bold mb-4">{t('brand')}</h3>
                        <p className="text-sm text-gray-400 mb-4">
                            {t('brandDesc')}
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-white transition-colors">

                            </a>
                            <a href="#" className="hover:text-white transition-colors">

                            </a>
                            <a href="#" className="hover:text-white transition-colors">
                                <Mail size={20}/>
                            </a>
                        </div>
                    </div>

                    {/* 快速链接 */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">{t('quickLinks')}</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/" className="hover:text-white transition-colors">{tn('home')}</Link></li>
                            <li><Link href="/film" className="hover:text-white transition-colors">{tn('movies')}</Link></li>
                            <li><Link href="/tv" className="hover:text-white transition-colors">{tn('tv')}</Link></li>
                            <li><Link href="/variety" className="hover:text-white transition-colors">{tn('variety')}</Link></li>
                        </ul>
                    </div>

                    {/* 分类 */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">{t('categories')}</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/anime" className="hover:text-white transition-colors">{tn('anime')}</Link></li>
                            <li><Link href="/documentary" className="hover:text-white transition-colors">{tn('documentary')}</Link></li>
                            <li><Link href="/match" className="hover:text-white transition-colors">{tn('sports')}</Link></li>
                            <li><Link href="/login" className="hover:text-white transition-colors">{tn('login')}</Link></li>
                        </ul>
                    </div>

                    {/* 帮助中心 */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">{t('help')}</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">{t('about')}</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">{t('terms')}</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">{t('privacy')}</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">{t('contact')}</a></li>
                        </ul>
                    </div>
                </div>

                {/* 版权信息 */}
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
                    <p>&copy; {new Date().getFullYear()} xiaomavv. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
