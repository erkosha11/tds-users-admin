import { useNavigate } from 'react-router-dom'
import { Button, Card } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { UsersTable, useGetUsersQuery } from 'entities/user'
import { useDeleteUser } from 'features/deleteUser'
import { PageLayout, ErrorState, CenteredSpinner } from 'shared/ui'
import { routes } from 'shared/config'

export const UsersListPage = () => {
  const navigate = useNavigate()
  const { data, isLoading, isError, refetch } = useGetUsersQuery()
  const { handleDelete, isDeleting } = useDeleteUser()

  if (isLoading) return <CenteredSpinner />

  if (isError) {
    return (
      <ErrorState
        title='Не удалось загрузить пользователей'
        message='Проверьте API.'
        onRetry={refetch}
      />
    )
  }

  return (
    <PageLayout
      title='Пользователи'
      extra={
        <Button
          type='primary'
          icon={<PlusOutlined />}
          onClick={() => navigate(routes.usersCreate)}
        >
          Добавить пользователя
        </Button>
      }
    >
      <Card variant='borderless'>
        <UsersTable
          users={data ?? []}
          onEdit={(id) => navigate(routes.userEdit(id))}
          onDelete={handleDelete}
          deleting={isDeleting}
        />
      </Card>
    </PageLayout>
  )
}
