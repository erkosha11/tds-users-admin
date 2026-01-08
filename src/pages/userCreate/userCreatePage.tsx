import { useNavigate } from 'react-router-dom'
import { useCreateUserForm } from 'features/createUser'
import { UserForm } from 'entities/user'
import { routes } from 'shared/config'
import { PageLayout } from 'shared/ui'

export const UserCreatePage = () => {
  const navigate = useNavigate()
  const { onSubmit, isSubmitting } = useCreateUserForm()

  return (
    <PageLayout title='Создание пользователя'>
      <UserForm
        mode='create'
        onSubmit={onSubmit}
        onCancel={() => navigate(routes.users)}
        submitButtonText='Создать пользователя'
        isSubmitting={isSubmitting}
      />
    </PageLayout>
  )
}
