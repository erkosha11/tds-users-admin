import { UserCreatePage } from 'pages/userCreate'
import { UserEditPage } from 'pages/userEdit'
import { UsersListPage } from 'pages/usersList'
import { routes } from 'shared/config'
import {
  Navigate,
  createBrowserRouter,
  RouterProvider as ReactRouterProvider
} from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to={routes.users} replace />
  },
  {
    path: routes.users,
    element: <UsersListPage />
  },
  {
    path: routes.usersCreate,
    element: <UserCreatePage />
  },
  {
    path: routes.usersEdit,
    element: <UserEditPage />
  },
  {
    path: '*',
    element: <Navigate to={routes.users} replace />
  }
])

export const RouterProvider = () => {
  return <ReactRouterProvider router={router} />
}
