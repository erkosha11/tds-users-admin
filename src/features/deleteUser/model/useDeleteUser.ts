import { message } from 'antd'
import { useDeleteUserMutation } from 'entities/user'

export const useDeleteUser = () => {
  const [deleteUser, { isLoading }] = useDeleteUserMutation()

  const handleDelete = async (id: number) => {
    try {
      await deleteUser(id).unwrap()
      message.success('Пользователь удален')
    } catch {
      message.error('Не удалось удалить пользователя')
    }
  }

  return { handleDelete, isDeleting: isLoading }
}
