import { useNavigate } from 'react-router-dom'
import { message } from 'antd'
import {
  useCreateUserMutation,
  mapFormValuesToCreatePayload,
  type UserFormValues
} from 'entities/user'
import { routes } from 'shared/config'

export const useCreateUserForm = () => {
  const navigate = useNavigate()
  const [createUser, { isLoading }] = useCreateUserMutation()

  const onSubmit = async (values: UserFormValues) => {
    try {
      await createUser(mapFormValuesToCreatePayload(values)).unwrap()
      message.success('Пользователь создан')
      navigate(routes.users)
    } catch {
      message.error('Не удалось создать пользователя')
    }
  }

  return { onSubmit, isSubmitting: isLoading }
}
