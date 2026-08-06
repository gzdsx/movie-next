'use client';

import React, {useState} from 'react';
import {Layout, Menu, theme, Avatar, Dropdown, Button} from 'antd';
import type {MenuProps} from 'antd';
import {
    DashboardOutlined,
    VideoCameraOutlined,
    UserOutlined,
    CommentOutlined,
    SettingOutlined,
    LogoutOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    PlayCircleOutlined,
    TeamOutlined,
    SafetyOutlined,
    FileTextOutlined,
    ToolOutlined, MailOutlined, QuestionOutlined,
    ReadOutlined, FormOutlined, UnorderedListOutlined,
    PictureOutlined, AppstoreOutlined, FolderOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useTranslations} from '@/contexts/BackendLocaleContext';
import LanguageSwitcher from '@/components/backend/LanguageSwitcher';
import {apiPost} from "@/lib/backendApi";
import {useAdministrator} from "@/contexts/BackendAppContext";
import Cookies from "js-cookie";

const {Header, Sider, Content} = Layout;

export default function AdminLayoutClient({
                                              children,
                                          }: {
    children: React.ReactNode;
}) {
    const {t} = useTranslations('admin');
    const {t: tNav} = useTranslations('nav');
    const [collapsed, setCollapsed] = useState(false);
    const pathname = usePathname();
    const administrator = useAdministrator();

    const {
        token: {colorBgContainer, borderRadiusLG},
    } = theme.useToken();

    const menuItems: MenuProps['items'] = [
        {
            key: '/admin',
            icon: <DashboardOutlined/>,
            label: <Link href="/admin">{t('dashboard')}</Link>,
        },
        {
            key: 'content',
            icon: <VideoCameraOutlined/>,
            label: t('contentManagement'),
            children: [
                {
                    key: '/admin/movies',
                    icon: <VideoCameraOutlined/>,
                    label: <Link href="/admin/movies">{t('movieManagement')}</Link>,
                },
                {
                    key: '/admin/movies/feedbacks',
                    icon: <QuestionOutlined/>,
                    label: <Link href="/admin/movies/feedbacks">{t('movieFeedbacks')}</Link>,
                },
            ],
        },
        {
            key: 'pages',
            icon: <FileTextOutlined/>,
            label: t('pageManagement'),
            children: [
                {
                    key: '/admin/pages',
                    icon: <FileTextOutlined/>,
                    label: <Link href="/admin/pages">{t('allPages')}</Link>,
                },
                {
                    key: '/admin/pages/create',
                    icon: <FileTextOutlined/>,
                    label: <Link href="/admin/pages/create">{t('addPage')}</Link>,
                },
            ],
        },
        {
            key: 'posts',
            icon: <ReadOutlined/>,
            label: t('postManagement'),
            children: [
                {
                    key: '/admin/posts',
                    icon: <UnorderedListOutlined/>,
                    label: <Link href="/admin/posts">{t('allPosts')}</Link>,
                },
                {
                    key: '/admin/posts/create',
                    icon: <FormOutlined/>,
                    label: <Link href="/admin/posts/create">{t('addPost')}</Link>,
                },
            ],
        },
        {
            key: 'user',
            icon: <TeamOutlined/>,
            label: t('userCenter'),
            children: [
                {
                    key: '/admin/users',
                    icon: <UserOutlined/>,
                    label: <Link href="/admin/users">{t('userManagement')}</Link>,
                },
                {
                    key: '/admin/roles',
                    icon: <SafetyOutlined/>,
                    label: <Link href="/admin/roles">{t('roleManagement')}</Link>,
                },
                {
                    key: '/admin/comments',
                    icon: <CommentOutlined/>,
                    label: <Link href="/admin/comments">{t('commentManagement')}</Link>,
                },
            ],
        },
        // {
        //     key: 'analytics',
        //     icon: <LineChartOutlined/>,
        //     label: t('dataAnalysis'),
        //     children: [
        //         {
        //             key: '/admin/analytics',
        //             icon: <BarChartOutlined/>,
        //             label: <Link href="/admin/analytics">{t('statistics')}</Link>,
        //         },
        //         {
        //             key: '/admin/reports',
        //             icon: <PieChartOutlined/>,
        //             label: <Link href="/admin/reports">{t('reports')}</Link>,
        //         },
        //     ],
        // },
        {
            key: 'system',
            icon: <SettingOutlined/>,
            label: t('systemManagement'),
            children: [
                {
                    key: '/admin/settings/general',
                    icon: <ToolOutlined/>,
                    label: <Link href="/admin/settings/general">{t('systemSettings')}</Link>,
                },
                {
                    key: '/admin/settings/mail',
                    icon: <MailOutlined/>,
                    label: <Link href="/admin/settings/mail">{t('mailSettings')}</Link>,
                }
            ],
        },
        {
            key: 'other',
            icon: <FolderOutlined/>,
            label: t('otherManagement'),
            children: [
                {
                    key: '/admin/materials',
                    icon: <AppstoreOutlined/>,
                    label: <Link href="/admin/materials">{t('materialManagement')}</Link>,
                },
                {
                    key: '/admin/swipers',
                    icon: <PictureOutlined/>,
                    label: <Link href="/admin/swipers">{t('swiperManagement')}</Link>,
                }
            ]
        },
    ];

    const logout = async () => {
        try {
            await apiPost('/auth/logout');
        }catch (e){

        }finally {
            Cookies.remove('adminToken');
            Cookies.remove('adminUser');
        }
        window.location.reload();
    }

    const userMenuItems = [
        {
            key: 'profile',
            label: tNav('profile'),
        },
        {
            key: 'settings',
            label: t('accountSettings'),
        },
        {
            key: 'signout',
            label: tNav('logout'),
            onClick: logout
        },
        {
            type: 'divider' as const,
        },
        {
            key: 'back',
            icon: <LogoutOutlined/>,
            label: <Link href="/">{t('backToFrontend')}</Link>,
        },
    ];

    return (
        <Layout style={{minHeight: '100vh'}}>
            <Sider
                trigger={null}
                collapsible
                collapsed={collapsed}
                style={{
                    background: colorBgContainer,
                    borderRight: '1px solid #f0f0f0',
                }}
            >
                <div style={{
                    height: 64,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderBottom: '1px solid #f0f0f0',
                }}>
                    <PlayCircleOutlined style={{fontSize: 28, color: '#ff4d4f'}}/>
                    {!collapsed && (
                        <span style={{
                            fontSize: 18,
                            fontWeight: 'bold',
                            marginLeft: 8,
                            color: '#262626',
                        }}>
              MovieHub
            </span>
                    )}
                </div>
                <Menu
                    mode="inline"
                    selectedKeys={[pathname]}
                    defaultOpenKeys={['/admin']}
                    style={{borderRight: 0}}
                    items={menuItems}
                />
            </Sider>
            <Layout>
                <Header
                    style={{
                        padding: '0 24px 0 0',
                        background: colorBgContainer,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: '1px solid #f0f0f0',
                    }}
                >
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined/> : <MenuFoldOutlined/>}
                        onClick={() => setCollapsed(!collapsed)}
                        style={{
                            fontSize: '16px',
                            width: 64,
                            height: 64,
                        }}
                    />

                    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                        <LanguageSwitcher/>
                        <Dropdown menu={{items: userMenuItems}} placement="bottomRight">
                            <div style={{cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8}}>
                                <Avatar icon={<UserOutlined/>} src={administrator?.avatar}/>
                                <span style={{color: '#262626'}}>{administrator?.name}</span>
                            </div>
                        </Dropdown>
                    </div>
                </Header>
                <Content
                    style={{
                        margin: 16,
                        padding: 16,
                        minHeight: 280,
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                    }}
                >
                    {children}
                </Content>
            </Layout>
        </Layout>
    );
}
