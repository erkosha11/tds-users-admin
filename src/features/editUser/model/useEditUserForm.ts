import { useNavigate } from 'react-router-dom'
import { useMemo } from 'react'
import { message } from 'antd'
import {
  useGetUserByIdQuery,
  useUpdateUserMutation,
  mapUserToFormValues,
  mapFormValuesToUpdatePayload,
  type UserFormValues
} from 'entities/user'
import { routes } from 'shared/config'

export const useEditUserForm = (userId: number | null) => {
  const navigate = useNavigate()
  const {
    data: user,
    isLoading,
    isFetching,
    isError,
    refetch
  } = useGetUserByIdQuery(userId ?? 0, {
    skip: !userId
  })

  const [updateUser, { isLoading: isSubmitting }] = useUpdateUserMutation()

  const initialValues = useMemo(() => user && mapUserToFormValues(user), [user])

  const onSubmit = async (values: UserFormValues) => {
    if (!userId) {
      message.error('Некорректный ID')
      return
    }

    try {
      await updateUser(mapFormValuesToUpdatePayload(userId, values)).unwrap()
      message.success('Пользователь обновлен')
      navigate(routes.users)
    } catch {
      message.error('Не удалось обновить пользователя')
    }
  }

  return {
    initialValues,
    onSubmit,
    isSubmitting,
    isLoading: isLoading || isFetching,
    isError,
    refetch
  }
}
