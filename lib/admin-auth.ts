import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'
import { SignJWT, jwtVerify } from 'jose'

export interface AdminSession {
  email: string
  isAdmin: boolean
}

function getAuthConfig() {
  const adminEmail = process.env.ADMIN_EMAIL
  const encodedPasswordHash = process.env.ADMIN_PASSWORD_HASH
  const jwtSecret = process.env.NEXTAUTH_SECRET

  if (!adminEmail || !encodedPasswordHash || !jwtSecret) {
    return null
  }

  return {
    adminEmail,
    passwordHash: Buffer.from(encodedPasswordHash, 'base64').toString('utf-8'),
    jwtSecret: new TextEncoder().encode(jwtSecret),
  }
}

export async function verifyCredentials(email: string, password: string): Promise<boolean> {
  const authConfig = getAuthConfig()
  if (!authConfig || email !== authConfig.adminEmail) return false
  return bcrypt.compare(password, authConfig.passwordHash)
}

export async function createSession(email: string): Promise<string> {
  const authConfig = getAuthConfig()
  if (!authConfig) {
    throw new Error('Admin auth is not configured')
  }

  const token = await new SignJWT({ email, isAdmin: true })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('24h')
    .sign(authConfig.jwtSecret)

  return token
}

export async function getSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get('admin-session')?.value

  if (!token) return null

  try {
    const authConfig = getAuthConfig()
    if (!authConfig) return null

    const verified = await jwtVerify(token, authConfig.jwtSecret)
    const payload = verified.payload as unknown as AdminSession
    return payload
  } catch {
    return null
  }
}

export async function destroySession() {
  const cookieStore = await cookies()
  cookieStore.delete('admin-session')
}
