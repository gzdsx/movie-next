import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';

export default async function LocaleNotFound() {
    const t = await getTranslations('common');

    return (
        <div
            className="flex flex-col gap-y-4 items-center justify-center mx-auto px-4 py-4 ext-white min-h-80 md:min-h-160">
            <h1 className="text-2xl font-bold mb-2">{t('error')}</h1>
            <div>
                <Link href="/" className={'bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-sm'}>
                    {t('backHome')}
                </Link>
            </div>
        </div>
    );
}
