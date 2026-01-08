import type { ReactNode } from 'react'
import { Modal } from 'antd'

interface ConfirmOptions {
  title: string
  content?: ReactNode
  okText?: string
  cancelText?: string
  okType?: 'primary' | 'danger'
  onOk?: () => void | Promise<void>
}

export const confirm = ({
  title,
  content,
  okText = 'Подтвердить',
  cancelText = 'Отмена',
  okType = 'danger',
  onOk
}: ConfirmOptions) =>
  Modal.confirm({ title, content, okText, cancelText, okType, onOk })
