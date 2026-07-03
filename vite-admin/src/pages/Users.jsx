import { Card, Table, Tag, Space, Button, Input, Modal } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { useState } from 'react'
import { useRequest } from 'ahooks'

const Users = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  // 模拟数据
  const dataSource = Array.from({ length: 20 }, (_, index) => ({
    key: index + 1,
    name: `用户${index + 1}`,
    email: `user${index + 1}@example.com`,
    role: index % 3 === 0 ? '管理员' : index % 2 === 0 ? '编辑' : '普通用户',
    status: index % 5 === 0 ? 'inactive' : 'active',
    createTime: new Date(Date.now() - index * 86400000).toLocaleDateString(),
  }))

  // 使用 ahooks 的 useRequest 模拟异步请求
  const { loading } = useRequest(
    () =>
      new Promise((resolve) => {
        setTimeout(() => resolve({ data: dataSource }), 1000)
      }),
    {
      manual: true,
    }
  )

  const columns = [
    {
      title: 'ID',
      dataIndex: 'key',
      width: 80,
    },
    {
      title: '用户名',
      dataIndex: 'name',
    },
    {
      title: '邮箱',
      dataIndex: 'email',
    },
    {
      title: '角色',
      dataIndex: 'role',
      render: (role) => {
        const colorMap = {
          管理员: 'red',
          编辑: 'blue',
          普通用户: 'green',
        }
        return <Tag color={colorMap[role]}>{role}</Tag>
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (status) => (
        <Tag color={status === 'active' ? 'success' : 'default'}>
          {status === 'active' ? '启用' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" icon={<EditOutlined />} size="small">
            编辑
          </Button>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            size="small"
            onClick={() => {
              Modal.confirm({
                title: '确认删除',
                content: `确定要删除用户 ${record.name} 吗？`,
                onOk() {
                  console.log('删除', record.key)
                },
              })
            }}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ]

  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys) => {
      setSelectedRowKeys(newSelectedRowKeys)
    },
  }

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <h2>用户管理</h2>
        <Space>
          <Input.Search placeholder="搜索用户" style={{ width: 200 }} />
          <Button type="primary" icon={<PlusOutlined />}>
            新增用户
          </Button>
        </Space>
      </div>

      <Card>
        <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={dataSource}
          loading={loading}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            pageSize: 10,
            showTotal: (total) => `共 ${total} 条`,
          }}
        />
      </Card>
    </div>
  )
}

export default Users
