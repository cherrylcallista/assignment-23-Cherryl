"use client"
import { Layout, Typography, Divider, Breadcrumb, Grid } from 'antd';
const { Header, Content, Footer } = Layout;
const { Title } = Typography;
const { useBreakpoint } = Grid;

import { AppMenu } from "@/components/exportComponents"
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

type AppTemplateType = {
    children: React.ReactNode
}

type BreadcrumbType = {
    title: React.ReactNode; 
}

function Capitalize(string: string) {
    return string[0].toLocaleUpperCase() + string.slice(1, string.length)
}

function AppTemplate({ children }: AppTemplateType) {
    const [ breadcrumbs, setBreadcrumbs ] = useState<BreadcrumbType[]>([]);
    const pathname = usePathname();

    const screens = useBreakpoint();
    const isMobile = screens.xs;

    useEffect(() => {
        const breakPath = pathname.split("/");
        const newBreadcrumbs: BreadcrumbType[] = [];
        let currentPath = ""; 

        breakPath.forEach(b => {
            const path = b.trim();
            if (path !== "") {
                currentPath += `/${path}`; 
                
                newBreadcrumbs.push({ 
                    title: <a href={currentPath}>{ Capitalize(path) }</a> 
                });
            }
        });

        setBreadcrumbs(newBreadcrumbs);
    }, [ pathname ])

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header 
                style={{ 
                    display: 'flex', 
                    flexDirection: isMobile ? 'column' : 'row',
                    alignItems: 'center', 
                    justifyContent: "space-between", 
                    padding: '0 24px', 
                    backgroundColor: '#001529', 
                    gap: "1rem" 
                }}
                
            >
                <Title level={3} 
                    style={{ 
                        color: 'white', 
                        margin: isMobile ? "0" : "0 2rem", 
                        minWidth: 150 
                    }}
                >
                    <Link href="/" style={{ color: 'white', fontSize: isMobile ? "1rem" : "" }}>
                        🎓 Data Integration & Deployment 
                    </Link>
                </Title>
                <AppMenu />
            </Header>
            
            <Content style={{ margin: isMobile ? "4rem 1rem 1rem 1rem" : "2rem 4rem" }}>
                <Breadcrumb items={breadcrumbs} style={{ marginBottom: "2rem" }}/>
                { children }
            </Content>
            
            <Footer style={{ textAlign: 'center', backgroundColor: '#f0f2f5', padding: '10px 50px' }}>
                <Divider style={{ margin: '10px 0' }} />
                <Title level={5} style={{ color: '#595959' }}>
                    © 2025 Cherryl Callista C. | Built with Ant Design and Typescript
                </Title>
            </Footer>
        </Layout>
    )
}

export default AppTemplate