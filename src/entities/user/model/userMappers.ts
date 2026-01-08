import type {
  User,
  UserCreatePayload,
  UserFormValues,
  UserUpdatePayload
} from './userTypes'

export const mapUserToFormValues = (user: User): UserFormValues => ({
  name: user.name,
  surname: user.surname,
  email: user.email,
  skills: user.skills.length
    ? user.skills.map((value) => ({ value }))
    : [{ value: '' }]
})

export const mapFormValuesToCreatePayload = (
  values: UserFormValues
): UserCreatePayload => ({
  name: values.name.trim(),
  surname: values.surname.trim(),
  email: values.email.trim(),
  skills: values.skills.map((s) => s.value.trim()).filter(Boolean)
})

export const mapFormValuesToUpdatePayload = (
  id: number,
  values: UserFormValues
): UserUpdatePayload => ({
  id,
  data: mapFormValuesToCreatePayload(values)
})
