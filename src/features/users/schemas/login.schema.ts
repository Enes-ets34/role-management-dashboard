import { z } from 'zod'

export const loginFormSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: 'E-posta zorunludur.' })
    .email({ message: 'Geçerli bir e-posta adresi girin.' }),
})

export type LoginFormValues = z.infer<typeof loginFormSchema>
