import { Button, Result } from 'antd'
import styles from './errorState.module.scss'

interface ErrorStateProps {
  title?: string
  message?: string
  retryLabel?: string
  onRetry?: () => void
}

export const ErrorState = ({
  title = 'Произошла ошибка',
  message = 'Попробуйте снова.',
  retryLabel = 'Повторить',
  onRetry
}: ErrorStateProps) => {
  return (
    <div className={styles.wrapper}>
      <Result
        status='error'
        title={title}
        subTitle={message}
        extra={
          onRetry ? (
            <Button type='primary' onClick={onRetry}>
              {retryLabel}
            </Button>
          ) : null
        }
      />
    </div>
  )
}
