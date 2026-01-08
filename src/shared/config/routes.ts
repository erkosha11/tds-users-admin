export const routes = {
  users: '/users',
  usersCreate: '/users/create',
  usersEdit: '/users/:id/edit',
  userEdit: (id: number | string) => `/users/${id}/edit`,
} as const
