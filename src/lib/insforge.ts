/// <reference types="vite/client" />
import { createClient } from '@insforge/sdk'

const baseUrl = import.meta.env.VITE_INSFORGE_URL || import.meta.env.NEXT_PUBLIC_INSFORGE_URL || 'https://ddnwg75z.us-east.insforge.app'
const anonKey = import.meta.env.VITE_INSFORGE_ANON_KEY || import.meta.env.NEXT_PUBLIC_INSFORGE_ANON_KEY || 'anon_36f35a609c083eb21c76bf66cf043997b423d18b2cdd30a03c5da743ecf7d473'

export const insforge = createClient({
  baseUrl,
  anonKey
})
