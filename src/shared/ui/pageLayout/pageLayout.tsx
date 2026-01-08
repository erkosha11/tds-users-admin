import type { ReactNode } from 'react'
import styles from './pageLayout.module.scss'
import { Flex, Typography } from 'antd'

interface PageLayoutProps {
  title: string
  extra?: ReactNode
  children: ReactNode
}

export const PageLayout = ({ title, extra, children }: PageLayoutProps) => {
  const { Title } = Typography
  return (
    <Flex
      align='center'
      justify='center'
      vertical
      gap='middle'
      className={styles.page}
    >
      <Flex align='center' justify='space-between' className={styles.header}>
        <Title level={2}>{title}</Title>
        {extra ? (
          <Flex align='center' gap='small'>
            {extra}
          </Flex>
        ) : null}
      </Flex>
      <Flex vertical gap='middle' className={styles.content}>
        {children}
      </Flex>
    </Flex>
  )
}
