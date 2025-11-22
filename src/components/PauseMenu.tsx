import React from "react";
import { Play, Pause, Home } from "lucide-react";

interface PauseMenuProps {
  onResume: () => void;
  onExitToMenu: () => void;
}

export const PauseMenu: React.FC<PauseMenuProps> = ({
  onResume,
  onExitToMenu,
}) => {
  return (
    <div className="absolute inset-0 bg-green-900/90 backdrop-blur-md flex items-center justify-center z-10 rounded-2xl">
      <div className="text-center px-6 py-8 space-y-6">
        {/* Pause Icon */}
        <div className="flex justify-center">
          <div className="bg-green-700/50 p-6 rounded-full">
            <Pause className="w-16 h-16 text-white" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-4xl font-bold text-white drop-shadow-lg">Paused</h2>

        {/* Buttons */}
        <div className="space-y-3">
          <button
            onClick={onResume}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-10 py-4 rounded-full text-xl font-bold shadow-2xl transform hover:scale-105 transition-all flex items-center gap-3 justify-center group"
          >
            <Play
              className="w-6 h-6 group-hover:animate-pulse"
              fill="currentColor"
            />
            Resume
          </button>

          <button
            onClick={onExitToMenu}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-10 py-4 rounded-full text-xl font-bold shadow-2xl transform hover:scale-105 transition-all flex items-center gap-3 justify-center group"
          >
            <Home className="w-6 h-6" />
            Exit to Menu
          </button>
        </div>

        <p className="text-green-200 text-sm">Press ESC or P to resume</p>
      </div>
    </div>
  );
};
