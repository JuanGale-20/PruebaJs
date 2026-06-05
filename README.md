# Workspace Reservation System SPA

## Overview

This project is a Single Page Application (SPA) built with JavaScript, Vite, TailwindCSS, and JSON Server.

The application simulates a workspace reservation system where users can log in, use role-based UI, and interact with reservation data through a mocked REST API.

### Key features

- User authentication
- Role-based behavior for admin and regular users
- SPA navigation with client-side routing
- Session persistence using LocalStorage
- Mock API integration using JSON Server
- Reservation listing and creation
- Reusable sidebar component

## Project structure

```txt
src
├── api
│   └── http.js
├── assets
├── components
│   └── Sidebar.js
├── controllers
│   ├── home.controller.js
│   └── login.controller.js
├── router
│   └── router.js
├── services
│   └── reservation.service.js
├── views
│   ├── homeView.js
│   └── loginView.js
├── utils.js
├── main.js
└── style.css
```

## Architecture

### Views

Views render screen templates and initialize the corresponding controller logic.

- `loginView.js`: login form view
- `homeView.js`: main application dashboard for admin and users

### Controllers

Controllers manage UI events, handle user actions, and coordinate API calls.

- `login.controller.js`: handles login form submission and session storage
- `home.controller.js`: loads reservations, handles reservation creation, and manages task/request UI

### Router

The router manages client-side navigation:

- renders views into the `#app` container
- intercepts internal links
- supports browser back/forward navigation

### Services

Services wrap API calls.

- `reservation.service.js`: fetches and creates reservation data

### Utils

Utility helpers for session management.

- `utils.js`: save, get, and remove session data from LocalStorage

## Technologies used

- JavaScript ES6+
- Vite
- TailwindCSS
- JSON Server
- Concurrently
- HTML5
- CSS3

## Setup

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm run dev
```

This command launches both Vite and JSON Server together.

## Available scripts

```json
{
  "scripts": {
    "dev": "concurrently \"vite\" \"json-server --watch db.json --port 3001\"",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

## Test credentials

Administrator:

```txt
admin@test.com
123456
```

Regular user:

```txt
user@test.com
123456
```

## Notes

The README content is written only in English and reflects the current project implementation.
