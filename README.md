# EventSphere

Web app for running college events. Students find and register for events, organizers manage them, and admins approve what goes live.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, React Hook Form and Zod. This repository is the frontend; it talks to a separate REST API.

## What it does

| Role | Can do |
|---|---|
| **Participant** | Search and filter events, register, cancel, and ask to become an organizer |
| **Organizer** | Create and edit events, upload images, see who registered, and check attendees in |
| **Admin** | Approve or reject events, review organizer requests, and manage users |

## How it's built

- **Typed API layer:** pages call the services in `src/services`, never Axios directly
- **Token refresh:** an Axios interceptor refreshes an expired session once and retries the request
- **Protected routes:** `src/proxy.ts` sends signed-out visitors to sign in, then back to the page they wanted
- **Shared validation:** the form types come from the Zod schemas in `src/schemas`
- **Direct uploads:** images go from the browser to Cloudinary, and only the URL reaches the API

## Run it

You need Node.js 20.9 or newer. Create `.env.local`:

```
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=
```

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). Events and accounts need a running API.

## Status

The gallery page uses sample content, and check-in is a button rather than a camera scan.
