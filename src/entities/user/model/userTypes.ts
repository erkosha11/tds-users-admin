export interface User {
  id: number
  name: string
  surname: string
  email: string
  skills: string[]
}

export interface UserFormSkill {
  value: string
}

export interface UserFormValues {
  name: string
  surname: string
  email: string
  skills: UserFormSkill[]
}

export interface UserCreatePayload {
  name: string
  surname: string
  email: string
  skills: string[]
}

export interface UserUpdatePayload {
  id: number
  data: {
    name: string
    surname: string
    email: string
    skills: string[]
  }
}
