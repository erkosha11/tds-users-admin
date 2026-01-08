import { ConfigProvider } from 'antd'
import ruRU from 'antd/locale/ru_RU'
import { RouterProvider } from './providers/routerProvider'
import { StoreProvider } from './providers/storeProvider'

export const App = () => {
  return (
    <StoreProvider>
      <ConfigProvider locale={ruRU}>
        <RouterProvider />
      </ConfigProvider>
    </StoreProvider>
  )
}
