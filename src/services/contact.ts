import type { ContactFormPayload, ContactFormResponse } from '@/types/contact'

import { httpClient } from './http'

export async function submitContactForm(payload: ContactFormPayload) {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT
  const { data } = await httpClient.post<ContactFormResponse>(endpoint, payload)

  return data
}
