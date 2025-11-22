# 🐍 Snake Game

A classic Snake game with multiple game modes built with React, TypeScript, and Tailwind CSS.

## Features

- 🎮 Four unique game modes:
  - **Classic**: Traditional snake game with walls
  - **No Walls**: Pass through walls and appear on the other side
  - **Extreme**: Speed increases as you eat more food
  - **Impossible**: Avoid deadly bad food that appears as you progress
- 🐍 Realistic snake design with animated head and body
- 🍎 Multiple food types:
  - Red Apple (10 points)
  - Golden Bonus (20 points, appears randomly)
  - Purple Skull (death in Impossible mode)
- 💀 Death animation before game over
- 📱 Mobile-friendly with touch controls
- 🏆 High score tracking per difficulty and game mode
- ⚡ Three difficulty levels (Easy, Medium, Hard)
- ⏸️ Pause functionality
- 🎨 Smooth animations and transitions

## How to Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   - The game will be available at `http://localhost:5173`

## How to Play

- **Desktop:** Use Arrow Keys or WASD to control the snake
- **Mobile:** Use the on-screen control buttons
- **Pause:** Press ESC or P
- **Objective:** Eat food to grow longer and increase your score
- **Avoid:** Hitting walls (in Classic/Extreme/Impossible), yourself, or bad food (in Impossible mode)

## Game Modes

- 🎮 **Classic:** Traditional snake - hit the walls and you die
- 🌀 **No Walls:** Pass through walls and appear on the opposite side
- ⚡ **Extreme:** Speed increases every time you eat food
- 💀 **Impossible:** Bad food appears - touch it and die! More bad food appears as you eat, and speed increases too

## Difficulty Levels

- 🐌 **Easy:** Slower speed, perfect for beginners
- 🐍 **Medium:** Normal speed, balanced gameplay
- 🚀 **Hard:** Faster speed, challenging experience

## Food Types

- 🍎 **Red Apple:** Worth 10 points
- ✨ **Golden Bonus:** Worth 20 points, appears randomly for a limited time
- 💀 **Purple Skull:** Only in Impossible mode - instant death!

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Technologies Used

- React 18
- TypeScript
- Tailwind CSS
- Vite
- Lucide React (for icons)

## Controls Summary

| Action | Desktop | Mobile |
|--------|---------|--------|
| Move Up | ↑ or W | Up Button |
| Move Down | ↓ or S | Down Button |
| Move Left | ← or A | Left Button |
| Move Right | → or D | Right Button |
| Pause | ESC or P | Pause Button |
| Start/Restart | Space or Enter | Click Button |

Enjoy the game! 🐍🎮
