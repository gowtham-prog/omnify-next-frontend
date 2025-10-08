

# Events Management Frontend

This is the **Next,js frontend application** for the Events Management system, built using **Next.js**, **TailwindCSS**, **ShadCN UI**, and **JavaScript**. This frontend oeprates on the FastAPI Restful backend.

### Attachments:
[Loom Video](https://www.loom.com/share/b0a819c239f448abaf9392b4d79485a0?sid=d5caac17-2a8e-48b0-bb64-2ab9d842f5f7) \
[Backend Git Repo](https://github.com/gowtham-prog/omnify-fastapi-backend.git)\
[Frontend Git Repo](https://github.com/gowtham-prog/omnify-next-frontend.git) \
[Swagger Docs](http://localhost:8000/docs)

## Table of Contents
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [Environment Variables](#environment-variables)

---

## Features
- Event listing, creation, and management
- Responsive design using TailwindCSS
- Reusable UI components via ShadCN
- Client-side routing with Next.js
- Modern JavaScript (ES6+) syntax

---

## Prerequisites
Before running the project, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or above recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- Git

---

## Installation
1. Clone the repository:

```bash
git clone https://github.com/gowtham-prog/omnify-next-frontend.git
````

2. Navigate to the project folder:

```bash
cd omnify-next-frontend.git
```

3. Install dependencies:

```bash
npm install
# or
yarn install
```

---

## Running the Project

### Development Server

Start the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application. The page will reload automatically when you make changes.

### Production Build

Build the application for production:

```bash
npm run build
# or
yarn build
```

Start the production server:

```bash
npm start
# or
yarn start
```

---


## Environment Variables

Create a `.env.local` file at the root to configure environment variables:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000

```

> Replace the values with your API endpoint or other configuration keys.

---

## Available Scripts

| Command          | Description                     |
| ---------------- | ------------------------------- |
| `npm run dev`    | Run the app in development mode |
| `npm run build`  | Build the app for production    |
| `npm start`      | Start the production server     |
| `npm run lint`   | Run linter checks               |
| `npm run format` | Format code using Prettier      |

---

