import { Flex, Spin } from 'antd'
import styles from './centeredSpinner.module.scss'

export const CenteredSpinner = () => {
  return (
    <Flex align='center' justify='center' className={styles.wrapper}>
      <Spin size='large' />
    </Flex>
  )
}
