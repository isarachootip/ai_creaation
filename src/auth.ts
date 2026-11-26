import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { prisma } from "./lib/prisma"
import bcrypt from "bcryptjs"
import { isRateLimited, recordFailure, clearFailures } from "./lib/rate-limit"

const LOGIN_MAX_ATTEMPTS = 5
const LOGIN_WINDOW_MS = 15 * 60 * 1000
// Used so unknown emails cost the same bcrypt time as known ones
const DUMMY_HASH = bcrypt.hashSync("timing-equalizer-not-a-real-password", 10)
const USE_SECURE_COOKIES = process.env.NODE_ENV === "production"
const COOKIE_PREFIX = USE_SECURE_COOKIES ? "__Secure-" : ""

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  cookies: {
    sessionToken: {
      name: `${COOKIE_PREFIX}ai-creation-post.session-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: USE_SECURE_COOKIES,
      },
    },
    callbackUrl: {
      name: `${COOKIE_PREFIX}ai-creation-post.callback-url`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: USE_SECURE_COOKIES,
      },
    },
    csrfToken: {
      name: `${USE_SECURE_COOKIES ? "__Host-" : ""}ai-creation-post.csrf-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: USE_SECURE_COOKIES,
      },
    },
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, request) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Brute-force protection: 5 failed attempts per email+IP per 15 minutes
        const email = String(credentials.email).trim().toLowerCase()
        const ip =
          request?.headers?.get("x-forwarded-for")?.split(",")[0]?.trim() ||
          request?.headers?.get("x-real-ip") ||
          "unknown"
        const limitKey = `login:${email}:${ip}`
        if (isRateLimited(limitKey, LOGIN_MAX_ATTEMPTS)) {
          console.warn(`[auth] login rate-limited for ${email}`)
          return null
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string }
        })

        // Always run bcrypt to keep timing similar whether or not the user exists
        const passwordsMatch = await bcrypt.compare(
          credentials.password as string,
          user?.passwordHash ?? DUMMY_HASH
        )

        if (!user || !passwordsMatch) {
          recordFailure(limitKey, LOGIN_WINDOW_MS)
          return null
        }

        clearFailures(limitKey)
        if (passwordsMatch) {
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          }
        }

        return null
      }
    })
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = (user as unknown as { role: string }).role
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        if (session.user) {
          session.user.id = token.id as string
          ;(session.user as unknown as { role: string }).role = token.role as string
        }
      }
      return session
    }
  },
  pages: {
    signIn: "/login",
  }
})
