# Corenna canary: v0

Corenna builds this branch every day through its own product, the same way a customer's build runs,
so a change in Next.js, pnpm, Capacitor, Gradle or GitHub's build machines breaks this build before it
breaks a customer's.

It is Next.js's own starter page in the shape v0 exports an app: App Router, Tailwind 4, pnpm, v0's
`next.config.mjs` and Vercel Analytics. The one addition is `output: 'export'`, which Corenna asks
every Next.js app for: a phone app has no server. It has no Capacitor setup: the build adds it, as it
does for customers' web apps. Please keep it that way.

More about Corenna: https://corenna.dev
