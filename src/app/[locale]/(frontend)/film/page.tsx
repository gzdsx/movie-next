import {apiGet} from "@/lib/api";
import MovieList from "@/components/MovieList";
import MoviePagination from "@/components/MoviePagination";
import PlotFilter from "@/components/PlotFilter";
import YearFilter from "@/components/YearFilter";
import RegionFilter from "@/components/RegionFilter";
import type {Metadata} from "next";
import HeroCarousel from "@/components/frontend/HeroCarousel";
import {getTranslations} from "next-intl/server";
import {getAlternates} from '@/i18n/alternates';

export async function generateMetadata(
    {params}: { params: Promise<{ locale: string }> }
): Promise<Metadata> {
    const {locale} = await params;
    const t = await getTranslations({locale, namespace: 'meta'});
    return {
        title: `${t('film')} - ${t('home')}`,
        keywords: "视频,视频分享,视频播放,美剧,Netflix网剧,HBO网剧",
        description: "美剧,韩剧,日剧,泰剧,泰剧,大陆剧,全球综艺和电影第一时间为您呈现,10万+全球最新的影视作品免费在线观看.",
        alternates: getAlternates('/film', locale)
    };
}

const getSlides = async () => {
    try {
        const res = await apiGet('/swipers/2/slides');
        return [...res.data.items];
    } catch (e:any) {
        console.log('server error', e.message);
        return [];
    }
};

const getMovies = async (page: number, params?: any) => {
    try {
        const offset = (page - 1) * 30;
        const res = await apiGet('/movies', {...params, type: 'film', offset, limit: 30});
        return res.data;
    } catch (e) {
        console.log(e);
        return {items: [], total: 0};
    }
};

export default async function Page({searchParams}: any) {
    const t = await getTranslations('filter');
    const slides = await getSlides();
    const {page = 1, tag = '', year = '', region = ''} = await searchParams;
    const {items: movies, total} = await getMovies(page, {tag, year, region});
    return (
        <>
            <HeroCarousel slides={slides}/>
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col gap-y-2 mb-4">
                    <PlotFilter current={tag}/>
                    <RegionFilter current={region}/>
                    <YearFilter current={year}/>
                </div>
                <MovieList title={t('latestMovies')} movies={movies}/>
                <MoviePagination total={total} current={Number(page)} pageSize={30}/>
            </div>
        </>
    );
}
