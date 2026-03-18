# 🎮 Game Tracker

A smart, dark-themed React Native application designed to manage and track video game playthroughs. Built with a focus on a clean "Cyber-Dashboard" aesthetic, this app helps gamers organize their backlog, log playtimes, and automatically calculate completion metrics.

## ✨ Features

* **Dynamic Status Tracking:** Easily shift games between `Unplayed`, `Playing`, and `Finished` states with dedicated UI badges.
* **Smart Chronology Engine:** Automatically calculates the total days taken to finish a game based on start and end dates. Includes strict validation to prevent time-travel paradoxes (e.g., finishing a game before starting it or before its release year).
* **Custom Error Handling:** Replaces native system alerts with a custom, glowing neon-red Error Terminal that perfectly matches the app's aesthetic.
* **Persistent Local Storage:** Uses `@react-native-async-storage/async-storage` to save all edits, additions, and status changes directly to the device's hard drive so progress is never lost.
* **Modern UI/UX:** Features a sleek dark mode layout, color-coded action buttons, and haptic feedback (vibration) for critical interactions like resetting game progress.

## 🛠️ Technology Stack

* **Framework:** React Native / Expo
* **Language:** JavaScript / JSX
* **Storage:** AsyncStorage
* **Platform:** Android & iOS compatible

## 👨‍💻 Developer Credit

**Mustaq Hasnat Tamim**
* **Email:** mustaqhasnattamim13@gmail.com
* **Institution:** Department of Environmental Science and Geography, Islamic University, Bangladesh

## 🚀 How to Run Locally

1. Clone this repository: `git clone https://github.com/mustaqhasnattamim/GameTracker.git`
2. Navigate into the directory: `cd GameTracker`
3. Install dependencies: `npm install`
4. Start the Expo server: `npx expo start`
5. Scan the QR code with the Expo Go app on your mobile device to test live.