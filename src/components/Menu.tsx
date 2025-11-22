import React from "react";
import { Play, Trophy, Palette } from "lucide-react";
import { GameMode, GAME_MODE_INFO, SnakeSkin } from "../types/game";

interface MenuProps {
  onStart: () => void;
  highScore: number;
  gameMode: GameMode;
  onGameModeChange: (mode: GameMode) => void;
  snakeSkin: SnakeSkin;
  onSnakeSkinChange: (skin: SnakeSkin) => void;
}

const SKIN_INFO: Record<SnakeSkin, { name: string; preview: string }> = {
  GREEN: {
    name: "Green",
    preview: "bg-gradient-to-br from-green-600 to-green-700",
  },
  ORANGE: {
    name: "Orange",
    preview: "bg-gradient-to-br from-orange-600 to-orange-700",
  },
  BROWN: {
    name: "Brown",
    preview: "bg-gradient-to-br from-amber-800 to-amber-900",
  },
};

export const Menu: React.FC<MenuProps> = ({
  onStart,
  highScore,
  gameMode,
  onGameModeChange,
  snakeSkin,
  onSnakeSkinChange,
}) => {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-green-900/95 via-emerald-900/95 to-green-900/95 backdrop-blur-sm flex items-center justify-center z-10 rounded-2xl">
      <div className="w-full h-full px-4 py-6 flex items-center justify-center">
        <div className="w-full max-w-4xl">
          <div className="w-full flex flex-col lg:flex-row gap-6">
            {/* LEFT: Menu content */}
            <div className="flex-1 space-y-5">
              <div className="text-center space-y-1 mb-1">
                <p className="text-green-200 text-sm md:text-base font-medium">
                  Choose Your Challenge
                </p>
              </div>

              {/* Game Mode Selection */}
              <div className="bg-green-800/60 backdrop-blur p-3 md:p-4 rounded-xl shadow-inner">
                <h3 className="text-base md:text-lg font-bold text-white mb-2 text-center">
                  Select Game Mode
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(GAME_MODE_INFO) as GameMode[]).map((mode) => {
                    const info = GAME_MODE_INFO[mode];
                    const isSelected = gameMode === mode;
                    return (
                      <button
                        key={mode}
                        onClick={() => onGameModeChange(mode)}
                        className={`p-2.5 md:p-3 rounded-lg transition-all text-left ${
                          isSelected
                            ? "bg-green-600 text-white shadow-lg ring-2 ring-green-400 scale-[1.02]"
                            : "bg-green-700/60 text-green-100 hover:bg-green-700"
                        }`}
                      >
                        <div className="text-2xl mb-1">{info.emoji}</div>
                        <div className="font-bold text-sm md:text-base mb-0.5">
                          {info.name}
                        </div>
                        <div className="text-[10px] md:text-xs opacity-90 leading-tight">
                          {info.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Snake Skin Selection */}
              <div className="bg-green-800/60 backdrop-blur p-3 md:p-4 rounded-xl shadow-inner">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Palette className="w-4 h-4 text-white" />
                  <h3 className="text-base md:text-lg font-bold text-white">
                    Snake Skin
                  </h3>
                </div>
                <div className="flex gap-3 justify-center">
                  {(Object.keys(SKIN_INFO) as SnakeSkin[]).map((skin) => {
                    const info = SKIN_INFO[skin];
                    const isSelected = snakeSkin === skin;
                    return (
                      <button
                        key={skin}
                        onClick={() => onSnakeSkinChange(skin)}
                        className={`flex flex-col items-center gap-1.5 p-2.5 rounded-lg transition-all ${
                          isSelected
                            ? "bg-green-600 ring-2 ring-green-400 scale-105"
                            : "bg-green-700/60 hover:bg-green-700"
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-lg ${info.preview} shadow-lg`}
                        />
                        <span className="text-white text-xs font-medium">
                          {info.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* High Score */}
              {highScore > 0 && (
                <div className="bg-green-800/60 backdrop-blur px-4 py-2.5 rounded-xl text-center">
                  <div className="flex items-center justify-center gap-2 text-amber-400">
                    <Trophy className="w-4 h-4" fill="currentColor" />
                    <span className="text-xs font-medium">
                      Best ({GAME_MODE_INFO[gameMode].name}):
                    </span>
                    <span className="text-xl font-bold">{highScore}</span>
                  </div>
                </div>
              )}

              {/* Start Button */}
              <button
                onClick={onStart}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-3 rounded-full text-lg font-bold shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-2 group"
              >
                <Play
                  className="w-5 h-5 group-hover:animate-pulse"
                  fill="currentColor"
                />
                Start Game
              </button>
            </div>
          </div>

          {/* Instructions block for small screens (stacked) */}
          <div className="mt-4 lg:hidden">
            <div className="bg-green-800/60 backdrop-blur p-3 rounded-xl text-green-100 text-xs space-y-1 text-center shadow-inner">
              <p className="font-semibold text-green-200 text-sm mb-1">
                How to Play
              </p>
              <p>🎮 Arrow Keys or WASD</p>
              <p>🍎 Normal apple = 10pts</p>
              <p>✨ Golden apple = 20pts (3s)</p>
              {gameMode === "IMPOSSIBLE" && (
                <p>💀 Purple food = instant death!</p>
              )}
              <p>⏸ ESC / P to Pause</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
