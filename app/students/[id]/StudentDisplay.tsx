"use client"
import { Typography, Descriptions, DescriptionsProps } from 'antd';
import { UserOutlined } from '@ant-design/icons';
const { Title } = Typography;

import { StudentTypes } from '@/utils/Types';

function StudentDisplay({ id, name, email, address, phone }: StudentTypes) {
    const items: DescriptionsProps['items'] = [
        {
            key: '1',
            label: 'Student ID',
            span: "filled",
            children: <p>{ id }</p>,
        },
        {
            key: '2',
            label: 'Name',
            span: "filled",
            children: <p>{ name }</p>,
        },
        {
            key: '3',
            label: 'Email',
            span: "filled",
            children: <p>{ email }</p>,
        },
        {
            key: '4',
            label: 'Address',
            span: "filled",
            children: <p>{`${address.street}, ${address.city}`}</p>,
        },
        {
            key: '5',
            label: 'Phone Number',
            span: "filled",
            children: <p>{ phone }</p>,
        },
    ];

    return (
        <div>
            <Title level={2} style={{ marginBottom: 30, color: '#5C33F6' }}>
                <UserOutlined /> Student Profile - {name}
            </Title> 

            <Descriptions items={items} />
        </div>
    );
};

export default StudentDisplay;