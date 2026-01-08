import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { Button, Flex, Space, Table, Tag } from 'antd'
import type { User } from 'entities/user'
import { confirm } from 'shared/ui'

interface UsersTableProps {
  users: User[]
  onEdit: (id: number) => void
  onDelete: (id: number) => void
  deleting?: boolean
}

export const UsersTable = ({
  users,
  onEdit,
  onDelete,
  deleting
}: UsersTableProps) => {
  const columns = [
    {
      title: '№',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      sorter: (a: User, b: User) => a.id - b.id
    },
    {
      title: 'Имя',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: User, b: User) => a.name.localeCompare(b.name)
    },
    {
      title: 'Фамилия',
      dataIndex: 'surname',
      key: 'surname',
      sorter: (a: User, b: User) => a.surname.localeCompare(b.surname)
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email'
    },
    {
      title: 'Навыки',
      dataIndex: 'skills',
      key: 'skills',
      render: (skills: string[]) => (
        <Flex gap='small' wrap='wrap'>
          {skills.length
            ? skills.map((skill, i) => <Tag key={`${skill}-${i}`}>{skill}</Tag>)
            : '-'}
        </Flex>
      )
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (_: unknown, record: User) => (
        <Space>
          <Button
            type='link'
            icon={<EditOutlined />}
            onClick={() => onEdit(record.id)}
          />
          <Button
            type='link'
            danger
            loading={deleting}
            icon={<DeleteOutlined />}
            onClick={() =>
              confirm({
                title: 'Удалить пользователя?',
                content: `${record.name} ${record.surname}`,
                okText: 'Удалить',
                onOk: () => onDelete(record.id)
              })
            }
          />
        </Space>
      )
    }
  ]

  return (
    <Table
      rowKey='id'
      columns={columns}
      dataSource={users}
      pagination={{ pageSize: 5 }}
      locale={{ emptyText: 'Нет данных' }}
    />
  )
}
