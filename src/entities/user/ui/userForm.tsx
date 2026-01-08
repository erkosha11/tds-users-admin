import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { Button, Card, Flex, Input } from 'antd'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import { emailPattern } from 'shared/lib/validators'
import type { UserFormValues } from 'entities/user'
import { DeleteOutlined } from '@ant-design/icons'
import styles from './userForm.module.scss'

const defaultValues: UserFormValues = {
  name: '',
  surname: '',
  email: '',
  skills: [{ value: '' }]
}

interface UserFormProps {
  mode: 'create' | 'edit'
  initialValues?: UserFormValues
  onSubmit: (values: UserFormValues) => void | Promise<void>
  submitButtonText: string
  isSubmitting?: boolean
  onCancel: () => void
}

interface FormFieldProps {
  label: string
  error?: string
  children: ReactNode
}

const FormField = ({ label, error, children }: FormFieldProps) => (
  <Flex vertical gap='small'>
    <Flex justify='space-between' align='center'>
      <label>{label}</label>
      {error ? <span className={styles.error}>{error}</span> : null}
    </Flex>
    {children}
  </Flex>
)

export const UserForm = ({
  mode,
  initialValues,
  onSubmit,
  submitButtonText,
  isSubmitting = false,
  onCancel
}: UserFormProps) => {
  const formLabel =
    mode === 'create'
      ? 'Форма создания пользователя'
      : 'Форма редактирования пользователя'

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<UserFormValues>({
    defaultValues: initialValues ?? defaultValues,
    mode: 'onTouched'
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'skills' })

  useEffect(() => {
    if (initialValues) reset(initialValues)
  }, [initialValues, reset])

  return (
    <Card variant='borderless'>
      <form onSubmit={handleSubmit(onSubmit)} aria-label={formLabel} noValidate>
        <Flex vertical gap='small'>
          <FormField label='Имя' error={errors.name?.message}>
            <Controller
              name='name'
              control={control}
              rules={{ required: 'Имя обязательно' }}
              render={({ field }) => (
                <Input
                  placeholder='Введите имя'
                  status={errors.name ? 'error' : undefined}
                  {...field}
                />
              )}
            />
          </FormField>

          <FormField label='Фамилия' error={errors.surname?.message}>
            <Controller
              name='surname'
              control={control}
              rules={{ required: 'Фамилия обязательна' }}
              render={({ field }) => (
                <Input
                  placeholder='Введите фамилию'
                  status={errors.surname ? 'error' : undefined}
                  {...field}
                />
              )}
            />
          </FormField>

          <FormField label='Email' error={errors.email?.message}>
            <Controller
              name='email'
              control={control}
              rules={{ required: 'Email обязателен', pattern: emailPattern }}
              render={({ field }) => (
                <Input
                  type='email'
                  placeholder='Введите email'
                  status={errors.email ? 'error' : undefined}
                  {...field}
                />
              )}
            />
          </FormField>

          <Flex vertical gap='small'>
            <Flex justify='space-between' align='center'>
              <span>Навыки</span>
              <Button
                type='dashed'
                onClick={() => append({ value: '' })}
                size='small'
              >
                Добавить навык
              </Button>
            </Flex>
            {fields.map((field, index) => (
              <Flex gap='small' key={field.id}>
                <Controller
                  name={`skills.${index}.value`}
                  control={control}
                  render={({ field }) => (
                    <Input
                      placeholder='Навык'
                      status={
                        errors.skills?.[index]?.value ? 'error' : undefined
                      }
                      {...field}
                    />
                  )}
                />
                <Button
                  type='link'
                  danger
                  disabled={fields.length === 1}
                  onClick={() => remove(index)}
                  icon={<DeleteOutlined />}
                />
              </Flex>
            ))}
          </Flex>

          <Flex justify='end' gap='small'>
            <Button onClick={onCancel} disabled={isSubmitting}>
              Отмена
            </Button>
            <Button type='primary' htmlType='submit' loading={isSubmitting}>
              {submitButtonText}
            </Button>
          </Flex>
        </Flex>
      </form>
    </Card>
  )
}
