import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'antd/dist/reset.css'
import '../index.scss'
import { App } from './app'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Корневой элемент не найден')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
)
