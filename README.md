# 🎵 PlayWise - The Intelligent Playlist Architect

![PlayWise Banner](https://img.shields.io/badge/Status-Active-brightgreen) ![React](https://img.shields.io/badge/React-19-blue) ![Vite](https://img.shields.io/badge/Vite-8-purple)

**PlayWise** is a modern, premium web application that curates the absolute best music playlist based on your available time and song preferences. Instead of manually picking songs to fit a commute or a workout session, PlayWise uses the classic **0/1 Knapsack Dynamic Programming Algorithm** to automatically select the most highly-rated songs that perfectly fit your exact timeframe without going over.

## ✨ Features

- **🧠 Algorithmic Curation:** Implements a 0/1 Knapsack Dynamic Programming approach to maximize the total "score" (enjoyment) of a playlist within a strict time limit.
- **🌍 Multi-Lingual Library:** Built-in support for filtering songs across multiple languages including English, Telugu, Hindi, and Tamil. Featuring top artists like BTS, Taylor Swift, Arijit Singh, and Karthik.
- **💎 Premium UI/UX:** Features a stunning dark-mode aesthetic with glassmorphism panels, smooth micro-animations, vibrant gradients, and responsive design.
- **⚡ Lightning Fast:** Built with Vite and React for instant hot module replacement (HMR) and highly optimized performance.

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository or extract the project folder.
2. Open your terminal and navigate to the project directory:
   ```bash
   cd CS_project_22
   ```
3. Install the required dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:5173`.

## 🛠️ How it Works (The Algorithm)

PlayWise solves the **0/1 Knapsack Problem** where:
- The **"Knapsack Weight Limit"** is the user's available time (in minutes).
- The **"Items"** are the songs in the selected candidate pool.
- The **"Item Weight"** is the duration of a song.
- The **"Item Value"** is the predefined score/rating of a song.

The algorithm builds a DP table to track the maximum score achievable for every time limit up to the user's defined maximum. It then backtracks through the table to identify precisely which songs were included in the optimal selection. 

You can view the algorithm implementation in `src/utils/knapsack.js`.

## 📁 Project Structure

```text
src/
├── components/          # Reusable UI components (SongLibrary, LanguageSelector, etc.)
├── data/                # Hardcoded song library (songs.js)
├── utils/               # Algorithmic logic (knapsack.js)
├── App.jsx              # Main application layout and state management
├── main.jsx             # React entry point
└── index.css            # Global styles, variables, and animations
```

## 🎨 Design System
- **Colors:** Vibrant Teals (`#2dd4bf`) and soft Purples (`#c084fc`) over a Deep Slate background (`#0f172a`).
- **Typography:** Uses the modern, highly legible `Inter` sans-serif font.
- **Visuals:** Relies on CSS drop shadows, glowing elements, SVG icons, and `backdrop-filter: blur()` for a high-end glassmorphism effect.

---
*Built with ❤️ for perfectly timed music experiences.*
"# PlayWise_Coding_Skills_2" 
