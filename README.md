# Uncooked

![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB&style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white&style=for-the-badge)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white&style=for-the-badge)
![Redux](https://img.shields.io/badge/Redux-764ABC?logo=redux&logoColor=white&style=for-the-badge)

## About

**Uncooked** is a digital wellness mobile app built with **React Native**, **Expo**, and **Redux Toolkit** that helps users break free from doomscrolling and digital burnout. It offers guided mindfulness exercises, a focus timer, an AI-powered wellness coach backed by the **Google Gemini API**, and a journal for tracking mood and attention quality.

## Features

- Wellness dashboard tracking mindful time, sessions, and overall progress
- Six guided mindfulness exercises with step-by-step breathing instructions
- Focus mode with configurable 15–90 minute concentration timers
- AI wellness coach powered by Google Gemini via a Node.js proxy backend
- Wellness journal for logging mood, attention quality, and milestones
- 7-day structured mindfulness challenge
- Push notifications via Expo Notifications to encourage consistent practice

## Technology Stack

- **Mobile**: React Native, Expo, TypeScript
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation, Expo Router
- **Backend**: Node.js, Express
- **AI**: Google Gemini API
- **Storage**: AsyncStorage

## Environment Setup

Use Node.js 22.13 or newer for [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/). No global Expo CLI is needed.

```bash
git clone https://github.com/aprameyak/Uncooked.git
cd Uncooked
npm ci
npm start
```

To open the web version directly, run `npm run web` instead of `npm start`. For mobile, use the device or simulator options shown by Expo.

### AI coach backend

Install backend dependencies from the repository root:

```bash
npm ci --prefix backend
```

Get a key from [Google AI Studio](https://ai.google.dev/gemini-api/docs/api-key). Create `backend/.env.local`, which Git ignores, and add:

```dotenv
GEMINI_API_KEY=your_gemini_api_key_here
```

Keep this key on the server; do not add it to the Expo app or commit it. From the repository root, start the backend in a second terminal:

```bash
node --env-file=backend/.env.local backend/index.js
```

The coach currently calls `http://localhost:3001/coach` directly. Use the default port for local web development. On a physical device, `localhost` refers to the device itself; connecting to a backend on another machine requires changing the app's endpoint.

## License

[MIT](LICENSE)
