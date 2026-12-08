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

### Prerequisites

- Node.js >= 18
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- Android Studio / Xcode for device emulation (or physical device with Expo Go)

### Installation

```bash
git clone https://github.com/aprameyak/Uncooked.git
cd Uncooked
npm install
```

### Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# Google Gemini API Key (required for AI wellness coach)
GEMINI_API_KEY=your_gemini_api_key_here

# Expo / React Native
EXPO_PUBLIC_API_URL=http://localhost:3000
```

Get your Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey).

### Running the App

```bash
# Start the development server
npm run dev

# Or start with Expo
npx expo start
```

The app will be available at:
- Mobile: Scan QR code with Expo Go app
- Web: http://localhost:8081

### Backend (Optional)

The AI wellness coach requires a Node.js proxy backend:

```bash
cd backend
npm install
npm run dev
```

The backend runs on port 3000 by default. Update `EXPO_PUBLIC_API_URL` in `.env` if using a different port.

---

## Contributing

PRs welcome! Please read our contributing guidelines before submitting.

## License

MIT License - see LICENSE file for details.
