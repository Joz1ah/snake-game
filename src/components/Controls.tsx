import React from "react";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Direction } from "../types/game";

interface ControlsProps {
  onDirectionChange: (direction: Direction) => void;
}

export const Controls: React.FC<ControlsProps> = ({ onDirectionChange }) => {
  const buttonClass =
    "w-16 h-16 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white rounded-xl shadow-lg flex items-center justify-center transition-all transform active:scale-95 touch-none";

  return (
    <div className="flex flex-col items-center gap-2 md:hidden">
      <button
        onClick={() => onDirectionChange("UP")}
        className={buttonClass}
        aria-label="Move up"
      >
        <ArrowUp size={32} />
      </button>
      <div className="flex gap-2">
        <button
          onClick={() => onDirectionChange("LEFT")}
          className={buttonClass}
          aria-label="Move left"
        >
          <ArrowLeft size={32} />
        </button>
        <button
          onClick={() => onDirectionChange("DOWN")}
          className={buttonClass}
          aria-label="Move down"
        >
          <ArrowDown size={32} />
        </button>
        <button
          onClick={() => onDirectionChange("RIGHT")}
          className={buttonClass}
          aria-label="Move right"
        >
          <ArrowRight size={32} />
        </button>
      </div>
    </div>
  );
};
