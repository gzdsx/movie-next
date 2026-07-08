import {Star, ThumbsUp, MessageCircle, Share2} from 'lucide-react';
import {apiGet} from "@/lib/api";
import {Link} from '@/i18n/navigation';
import {Metadata} from "next";
import {MovieCard} from "@/components/MovieCard";
import AdsenseBanner from "@/components/AdsenseBanner";
import VideoPlayer from "@/components/VideoPlayer";
import {getTranslations} from "next-intl/server";
import {getAlternates} from '@/i18n/alternates';

const getVideo = async (vid: string) => {
    try {
        const res = await apiGet(`/movies/${vid}`);
        return {...res.data};
    } catch (e) {
        //console.log(e);
        return {};
    }
}

const getRelatedVideos = async (id: number) => {
    try {
        const res = await apiGet(`/movies/${id}/related`, {limit: 10});
        return res.data.items;
    } catch (e) {
        console.log(e);
        return [];
    }
}

export async function generateMetadata({params}: any): Promise<Metadata> {
    const {vid, locale} = await params;
    const t = await getTranslations('common');

    // 从你的 Laravel API 获取电影详情
    const movie = await getVideo(vid);

    if (movie.id) {
        return {
            title: `${movie.title + '-' + movie.source_name} - ${t('appName')}`,
            keywords: `名称:${movie.title},别名:${movie.alias},导演:${movie.directors},主演:${movie.actors}`,
            description: `剧情介绍：${movie.description?.slice(0, 100)}...`,
            alternates: getAlternates(`/video/${vid}`, locale),
            openGraph: {
                images: [movie.thumbnail], // 社交媒体分享时的预览图
            },
        };
    }

    return {
        title: `${t('error')} - ${t('appName')}`,
        alternates: getAlternates(`/video/${vid}`, locale)
    };
}

export default async function VideoPage({params}: { params: { vid: string } }) {
    const {vid} = await params;
    const video: any = await getVideo(vid);
    const relatedVideos = await getRelatedVideos(video.id || 0);
    const comments: any[] = [];
    const tVideo = await getTranslations('video');
    const tMovie = await getTranslations('movie');
    const tCommon = await getTranslations('common');
    const tComment = await getTranslations('comment');
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: video.title,
        description: video.description,
        thumbnailUrl: video.thumbnail,
        contentUrl: video.source_src,
        uploadDate: video.created_at ? new Date(video.created_at).toISOString() : '',
    }

    if (!video.id) {
        return (
            <div
                className="flex flex-col gap-y-4 items-center justify-center mx-auto px-4 py-4 ext-white min-h-80 md:min-h-160">
                <h1 className="text-2xl font-bold mb-2">{tVideo('deleted')}</h1>
                <div>
                    <Link href="/" className={'bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-sm'}>{tCommon('backHome')}</Link>
                </div>
            </div>
        )
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
            />
            <div className="container mx-auto px-4 py-4 ext-white">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="grow">
                        {/* 视频播放器 */}
                        <div className="relative bg-gray-900 rounded-lg overflow-hidden mb-8">
                            <div className="aspect-video bg-black flex items-center justify-center">
                                <VideoPlayer
                                    src={video.source_src}
                                    currentSourceId={video.source_id}
                                    sources={video.sources}
                                    poster={video.thumbnail}
                                />
                            </div>
                        </div>
                        {/* 视频信息 */}
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold mb-2">{video?.title + ' - ' + video?.source_name}</h1>
                            <div className="flex items-center gap-4 text-gray-400 mb-4">
                                <span className="flex items-center gap-1">
                                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500"/>
                                    {video.score || '8.0'}
                                </span>
                                <span>{video.year}</span>
                                <span>{video.regions}</span>
                                <span>{video.tags}</span>
                            </div>
                            {
                                video.directors && (
                                    <div className="flex items-center gap-4 mb-4">
                                        <span>{tMovie('director')}:{video.directors}</span>
                                    </div>
                                )
                            }
                            {
                                video.actors && (
                                    <div className="flex items-center gap-4 mb-4">
                                        <span>{tMovie('actors')}:{video.actors}</span>
                                    </div>
                                )
                            }
                            {
                                (video.description && video.description !== '内详') && (
                                    <p className="text-gray-300 leading-relaxed">
                                        {video.description}
                                    </p>
                                )
                            }
                            <div className="gap-4 mt-4">
                                <h2>{tVideo('episodes')}</h2>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {
                                        video.sources.map((source: any) => (
                                            <Link
                                                href={`/video/${source.vid}`} key={source.id}
                                                className={`border border-gray-300 rounded px-2 py-1 text-sm ${source.id === video.source_id ? 'bg-red-400! border-red-400' : ''}`}
                                            >
                                                <span>{source.name}</span>
                                            </Link>
                                        ))
                                    }
                                </div>
                            </div>
                            <div className="flex gap-4 mt-4">
                                <button
                                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                                    <ThumbsUp className="w-4 h-4"/>
                                    {tVideo('like')}
                                </button>
                                <button
                                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                                    <Share2 className="w-4 h-4"/>
                                    {tVideo('share')}
                                </button>
                            </div>
                        </div>
                        <AdsenseBanner dataAdSlot="9313405668"/>
                        {/* 评论区 */}
                        <div>
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <MessageCircle className="w-5 h-5"/>
                                {tVideo('comments')} ({comments.length})
                            </h2>

                            {/* 发表评论 */}
                            <form className="mb-6">
                              <textarea
                                  placeholder={tVideo('commentPlaceholder')}
                                  className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 resize-none"
                                  rows={3}
                              />
                                <button
                                    type="button"
                                    className="mt-2 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition-colors"
                                >
                                    {tVideo('postComment')}
                                </button>
                            </form>

                            {/* 评论列表 */}
                            <div className="space-y-4">
                                {comments.map((item) => (
                                    <div key={item.id} className="bg-gray-900 rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-medium">{item.user}</span>
                                            <span className="text-sm text-gray-500">{item.time}</span>
                                        </div>
                                        <p className="text-gray-300 mb-3">{item.content}</p>
                                        <div className="flex items-center gap-4 text-sm text-gray-500">
                                            <button
                                                className="flex items-center gap-1 hover:text-red-500 transition-colors">
                                                <ThumbsUp className="w-4 h-4"/>
                                                {item.likes}
                                            </button>
                                            <button className="hover:text-red-500 transition-colors">{tComment('reply')}</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="w-full md:min-w-110 md:max-w-110">
                        {/* 相关视频 */}
                        <div className="lg:col-span-2">
                            <h2 className="text-xl font-bold mb-4">{tVideo('related')}</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {relatedVideos.map((vod: any) => (
                                    <MovieCard key={vod.id} movie={vod} linkTarget={'_self'}/>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
