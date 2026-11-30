// Configuracion de conexion con el backend (Spring Boot en Render o local)
export const API_URL: string =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ??
  (import.meta.env.PROD
    ? 'https://hotelaventura-backend.onrender.com/api'
    : 'http://localhost:8080/api')

export const STORAGE_KEYS = {
  token: 'ha_token',
  user: 'ha_user',
} as const
