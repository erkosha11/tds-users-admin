import { useNavigate, useParams } from 'react-router-dom'
import { useEditUserForm } from 'features/editUser'
import { UserForm } from 'entities/user'
import { routes } from 'shared/config'
import { PageLayout, ErrorState, CenteredSpinner } from 'shared/ui'

export const UserEditPage = () => {
  const navigate = useNavigate()
  const userId = Number(useParams().id) || null
  const { initialValues, onSubmit, isLoading, isError, refetch, isSubmitting } =
    useEditUserForm(userId)

  if (!userId) {
    return (
      <PageLayout title='Редактирование пользователя'>
        <ErrorState
          title='Некорректный ID'
          message='Вернитесь к списку пользователей.'
          retryLabel='К списку'
          onRetry={() => navigate(routes.users)}
        />
      </PageLayout>
    )
  }

  if (isLoading)
    return (
      <PageLayout title='Редактирование пользователя'>
        <CenteredSpinner />
      </PageLayout>
    )

  if (isError) {
    return (
      <PageLayout title='Редактирование пользователя'>
        <ErrorState
          title='Не удалось загрузить пользователя'
          message='Проверьте соединение.'
          onRetry={refetch}
        />
      </PageLayout>
    )
  }

  return (
    <PageLayout title='Редактирование пользователя'>
      <UserForm
        mode='edit'
        initialValues={initialValues}
        onSubmit={onSubmit}
        onCancel={() => navigate(routes.users)}
        submitButtonText='Сохранить изменения'
        isSubmitting={isSubmitting}
      />
    </PageLayout>
  )
}
