This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
.env
# Copy from .env.local on the Vercel dashboard<br>
# https://nextjs.org/learn/dashboard-app/setting-up-your-database#create-a-postgres-database<br>
POSTGRES_URL=postgres://user:password@localhost:5432/dbname<br>
POSTGRES_PRISMA_URL=<br>
POSTGRES_URL_NON_POOLING=<br>
POSTGRES_USER=postgres<br>
POSTGRES_HOST=localhost<br>
POSTGRES_PASSWORD=password<br>
POSTGRES_DATABASE=dnname<br>



# This was inserted by `prisma init`:<br>
# Environment variables declared in this file are automatically made available to Prisma.<br>
# See the documentation for more detail: https://pris.ly/d/prisma-schema#accessing-environment-variables-from-the-schema<br>

# Prisma supports the native connection string format for PostgreSQL, MySQL, SQLite, SQL Server, MongoDB and CockroachDB.<br>
# See the documentation for all the connection string options: https://pris.ly/d/connection-strings<br>

DATABASE_URL="postgres://user:password@localhost:port/dbname"<br>
NEXTAUTH_SECRET ="your_secret_key"<br>
SESSION_SECRET="your_secret_key_session"<br>
# AUTH_URL='http://localhost:3000/auth'<br>

GOOGLE_CLIENT_ID="your_key.apps.googleusercontent.com"<br>
GOOGLE_CLIENT_SECRET="google_sercet_key"<br>

#Comme TinyMCE est utilisé côté client, la variable doit obligatoirement commencer par NEXT_PUBLIC_ pour être accessible dans le code client.<br>
NEXT_PUBLIC_TINYMCE_API_KEY="tinyMce_key"<br>
NEXT_PUBLIC_SITE_URL="http://localhost:3000"<br>
NEXT_PUBLIC_APP_URL="http://localhost:3000"<br>
<br>

UPSTASH_REDIS_REST_URL="https://powerful-bug-number.upstash.io"<br>
UPSTASH_REDIS_REST_TOKEN="redis_key"<br>

RESEND_TOKEN="resend_key"<br><br>

## Getting Started<br>

First, run the development server:<br>

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
