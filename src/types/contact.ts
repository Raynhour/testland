export interface ContactFormPayload {
  name: string
  email: string
  message: string
}

export interface ContactFormResponse {
  id?: string
  message?: string
}
