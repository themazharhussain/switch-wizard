# Switch Wizard

A landing page and sign-up flow for a UK bill-switching service. It finds people a better deal on energy, broadband and mobile, then handles the switch for them. It is built with Next.js 16 (App Router), React 19 and Tailwind CSS v4.

**Live demo:** https://switch-wizard.vercel.app

## Screenshots

![Home page](docs/screenshots/home-desktop.png)

| Log in | Register |
| --- | --- |
| ![Login](docs/screenshots/login-desktop.png) | ![Register](docs/screenshots/register-desktop.png) |

<p align="center">
  <img src="docs/screenshots/home-mobile.png" width="260" alt="Home on mobile" />
  <img src="docs/screenshots/login-mobile.png" width="260" alt="Login on mobile" />
</p>

## Features

- Landing page sections: hero with animated deal cards, stats, "How it works", an FAQ accordion and a call-to-action band.
- Log in and register pages with client-side validation (email format, 8-character minimum password) and loading states.
- Separate layouts: a main layout (header and footer) and an auth layout, using App Router route groups.
- Subtle entrance and hover animations built with Motion.
- Fully responsive, mobile first.

## Tech stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Motion · deployed on Vercel

## Project structure

```
src/
  app/            routes: / and (auth)/login, (auth)/register
  components/     home/ sections, shared/ header and footer, ui/ button, input, loader
  layouts/        MainLayout, AuthLayout
  utils/          form validation
```

## Run locally

```bash
npm install
npm run dev       # http://localhost:3000
npm run build && npm start
npm run lint
```
