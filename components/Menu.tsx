"use client"
import { Menu, Grid } from 'antd';
import { HomeOutlined, TeamOutlined, InfoCircleOutlined } from '@ant-design/icons';
const { useBreakpoint } = Grid;
import Link from 'next/link';

const items = [
    {
        key: 'home',
        icon: <HomeOutlined />,
        label: (
            <Link href="/">Home</Link>
        ),
    },
    {
        key: 'students',
        icon: <TeamOutlined />,
        label: (
            <Link href="/students">Students</Link>
        ),
    },
    {
        key: 'about',
        icon: <InfoCircleOutlined />,
        label: (
            <Link href="/about">About</Link>
        ),
    },
    
];

function AppMenu() {
    const screens = useBreakpoint();
    const isMobile = screens.xs;
    
    return (
        <Menu
            theme="dark"
            mode="horizontal"
            defaultSelectedKeys={['/']}
            items={items}
            style={{
                width: "100vw",
                justifyContent: isMobile ? "center" : ""
            }}
        />
    );
};

export default AppMenu;