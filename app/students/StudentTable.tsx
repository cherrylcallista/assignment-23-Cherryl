"use client"
import { Table, Button, Typography, Tag, Space } from 'antd';
import type { TableProps } from 'antd';
import Link from 'next/link';
import { EyeOutlined, UserOutlined } from '@ant-design/icons';
import { StudentTypes } from '@/utils/Types';

const { Title } = Typography;

type StudentTableType = {
    students: StudentTypes[]
}

function StudentTable({ students }: StudentTableType) {
    const columns: TableProps<StudentTypes>['columns'] = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            render: (text) => <strong>{text}</strong>,
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
            render: (text) => <Tag color="blue">{text}</Tag>,
        },
        {
            title: 'City',
            dataIndex: ['address', 'city'],
            key: 'city',
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Space>
                    <Link href={`/students/${record.id}`}>
                        <Button type="primary" icon={<EyeOutlined />} size="small">Details</Button>
                    </Link>
                </Space>
            ),
            width: 120,
        },
    ];

    return (
        <div>
            <Title level={2} style={{ color: '#5C33F6' }}>Student Directory <UserOutlined /></Title>

            <Table 
                columns={columns}
                dataSource={students} 
                rowKey="id" 
                pagination={{ pageSize: 5 }}
                scroll={{ x: 'max-content' }}
                bordered
            />
        </div>
    )
}

export default StudentTable
