import React from "react";
import { Position, GRID_SIZE, Food, GameState, SnakeSkin } from "../types/game";
import { Apple, Skull } from "lucide-react";

interface GameBoardProps {
  snake: Position[];
  food: Food[];
  gameState: GameState;
  snakeSkin: SnakeSkin;
}

const SNAKE_COLORS = {
  GREEN: {
    head: "from-green-600 to-green-700",
    body: (index: number) => `hsl(140, 60%, ${50 - index * 0.8}%)`,
    bodyGradient: (index: number) => `hsl(140, 55%, ${45 - index * 0.8}%)`,
    eyes: "bg-red-500",
  },
  ORANGE: {
    head: "from-orange-600 to-orange-700",
    body: (index: number) => `hsl(30, 70%, ${55 - index * 0.8}%)`,
    bodyGradient: (index: number) => `hsl(30, 65%, ${50 - index * 0.8}%)`,
    eyes: "bg-yellow-300",
  },
  BROWN: {
    head: "from-amber-800 to-amber-900",
    body: (index: number) => `hsl(25, 50%, ${40 - index * 0.8}%)`,
    bodyGradient: (index: number) => `hsl(25, 45%, ${35 - index * 0.8}%)`,
    eyes: "bg-amber-400",
  },
};

export const GameBoard: React.FC<GameBoardProps> = ({
  snake,
  food,
  gameState,
  snakeSkin,
}) => {
  const cellSize = 100 / GRID_SIZE;
  const isDying = gameState === "DYING";
  const colors = SNAKE_COLORS[snakeSkin];

  const isSnakeSegment = (x: number, y: number): number => {
    const index = snake.findIndex(
      (segment) => segment.x === x && segment.y === y
    );
    return index;
  };

  const getFoodAt = (x: number, y: number): Food | undefined => {
    return food.find((f) => f.position.x === x && f.position.y === y);
  };

  const getSnakeDirection = (index: number): string => {
    if (index === snake.length - 1) return "TAIL";
    const current = snake[index];
    const next = snake[index + 1];

    if (next.x < current.x) return "RIGHT";
    if (next.x > current.x) return "LEFT";
    if (next.y < current.y) return "DOWN";
    if (next.y > current.y) return "UP";
    return "RIGHT";
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-green-100 via-emerald-50 to-green-100 rounded-2xl shadow-2xl overflow-hidden border-4 border-green-200">
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, #10b981 1px, transparent 1px),
            linear-gradient(to bottom, #10b981 1px, transparent 1px)
          `,
          backgroundSize: `${cellSize}% ${cellSize}%`,
        }}
      />

      {/* Render grid cells */}
      {Array.from({ length: GRID_SIZE }).map((_, y) =>
        Array.from({ length: GRID_SIZE }).map((_, x) => {
          const snakeIndex = isSnakeSegment(x, y);
          const isHead = snakeIndex === 0;
          const isBody = snakeIndex > 0;
          const foodItem = getFoodAt(x, y);
          const direction = isBody ? getSnakeDirection(snakeIndex) : null;

          return (
            <div
              key={`${x}-${y}`}
              className="absolute transition-all duration-100"
              style={{
                left: `${x * cellSize}%`,
                top: `${y * cellSize}%`,
                width: `${cellSize}%`,
                height: `${cellSize}%`,
              }}
            >
              {/* Snake head */}
              {isHead && (
                <div
                  className={`w-full h-full flex items-center justify-center ${
                    isDying ? "animate-ping" : ""
                  }`}
                >
                  <div
                    className={`w-[90%] h-[90%] bg-gradient-to-br ${
                      colors.head
                    } rounded-lg shadow-lg flex items-center justify-center relative ${
                      isDying ? "opacity-50" : ""
                    }`}
                  >
                    {/* Snake eyes */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex gap-1.5 mb-2">
                        <div
                          className={`w-2 h-2 ${colors.eyes} rounded-full shadow-inner`}
                        ></div>
                        <div
                          className={`w-2 h-2 ${colors.eyes} rounded-full shadow-inner`}
                        ></div>
                      </div>
                    </div>
                    {/* Tongue */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1">
                      <div className="w-0.5 h-2 bg-red-600"></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Snake body */}
              {isBody && (
                <div
                  className={`w-full h-full flex items-center justify-center ${
                    isDying ? "animate-pulse" : ""
                  }`}
                >
                  <div
                    className={`rounded-md shadow-md ${
                      isDying ? "opacity-50" : ""
                    }`}
                    style={{
                      width:
                        direction === "LEFT" || direction === "RIGHT"
                          ? "95%"
                          : "85%",
                      height:
                        direction === "UP" || direction === "DOWN"
                          ? "95%"
                          : "85%",
                      background: `linear-gradient(135deg, 
                        ${colors.body(snakeIndex)} 0%, 
                        ${colors.bodyGradient(snakeIndex)} 100%)`,
                    }}
                  >
                    {/* Snake scale pattern */}
                    <div className="w-full h-full opacity-30 flex items-center justify-center">
                      <div className="w-2 h-2 bg-black/20 rounded-full"></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Normal Food */}
              {foodItem && foodItem.type === "NORMAL" && (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="relative w-[75%] h-[75%] flex items-center justify-center">
                    <Apple className="w-full h-full fill-red-500 text-red-500 drop-shadow-lg" />

                    <div className="absolute inset-0 bg-red-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
                  </div>
                </div>
              )}

              {/* Bonus Food with Timer */}
              {foodItem && foodItem.type === "BONUS" && (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="relative w-[80%] h-[80%] flex flex-col items-center justify-center">
                    <Apple className="w-full h-full fill-[#FFD700] text-[#FFD700] drop-shadow-[0_0_10px_#FFD700]" />

                    <div className="absolute inset-0 bg-yellow-400 rounded-full blur-xl opacity-40 animate-pulse"></div>
                    {foodItem.timer !== undefined && (
                      <div className="absolute -bottom-1 text-[8px] font-bold text-yellow-600 bg-white/90 px-1 rounded">
                        {Math.ceil(foodItem.timer / 10)}s
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Bad Food */}
              {foodItem && foodItem.type === "BAD" && (
                <div className="w-full h-full flex items-center justify-center animate-pulse">
                  <div className="relative w-[75%] h-[75%] flex items-center justify-center">
                    <Skull className="w-full h-full text-purple-600 drop-shadow-lg" />
                    <div className="absolute inset-0 bg-purple-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}

      {/* Death overlay */}
      {isDying && (
        <div className="absolute inset-0 bg-red-900/20 animate-pulse pointer-events-none"></div>
      )}
    </div>
  );
};
