# ⚡ habitBeat

> **Offline-first habit tracking built with React Native, Expo, Zustand & MMKV storage.**

`habitBeat` is a fast, offline-first mobile application designed to help users build consistency and maintain daily habit streaks without distraction.

---

## ✨ Features

- **⚡ Offline-First Architecture**: Ultra-fast synchronous state persistence powered by `react-native-mmkv`.
- **🔥 Habit Streaks & Stats**: Track active streaks, completion rates, and total check-ins.
- **🔔 Smart Nudge Reminders**: Periodic interval notifications (every 2h, 4h, 6h, 12h) that automatically pause for the rest of the day once a habit is completed.
- **📅 Consistency Grid**: Interactive current-month activity heatmap grid.
- **🏆 Achievements & Badges**: Unlock milestones as you build streaks and complete check-ins.
- **🎨 Sleek Dark UI**: Tailored modern dark theme with smooth Reanimated physics and confetti celebrations.

---

## 🛠 Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) / [Expo SDK 54](https://expo.dev/)
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Local Storage**: [react-native-mmkv](https://github.com/mrousavy/react-native-mmkv)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) / [NativeWind v5](https://www.nativewind.dev/)
- **Animations**: [React Native Reanimated](https://docs.expo.dev/versions/latest/sdk/reanimated/)
- **Notifications**: [Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/)

---

## 🚀 Quick Start

### 1. Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [Android Studio](https://developer.android.com/studio) (for Android Emulator / Native Builds)

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/habitBeat.git
cd habitBeat
npm install
```

### 3. Run Development Server

Launch the Expo Metro bundler:

```bash
npm start
```

### 4. Native Development Build (Android)

Run a native Android development build:

```bash
npm run android
```

Or perform a clean prebuild:

```bash
npm run prebuild:clean
npm run android
```

---

## 📁 Project Structure

```text
habitBeat/
├── app/                  # Expo Router file-based screens
│   ├── _layout.tsx       # Root layout & global providers
│   ├── index.tsx         # Home dashboard screen
│   ├── analytics.tsx     # Progress heatmap & achievements screen
│   └── settings.tsx      # App settings & profile screen
├── components/           # Reusable UI & feature components
│   ├── habits/           # Habit cards, modal & stats headers
│   ├── ui/               # Toast banners & Confetti animations
│   └── CalendarHeatmap.tsx # Activity heatmap grid component
├── store/                # Zustand stores with MMKV persistence
│   ├── habitStore.ts
│   ├── settingsStore.ts
│   └── toastStore.ts
├── services/             # Storage & notification services
│   ├── NotificationService.ts
│   └── storage.ts
├── types/                # TypeScript type definitions
└── utils/                # Date helpers & streak algorithms
```

---

## 📄 License

This project is licensed under the MIT License.
