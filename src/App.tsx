import { useState } from "react";
import { GameBoard } from "./components/GameBoard";
import { ScoreBoard } from "./components/ScoreBoard";
import { Controls } from "./components/Controls";
import { Menu } from "./components/Menu";
import { GameOver } from "./components/GameOver";
import { PauseMenu } from "./components/PauseMenu";
import { useSnakeGame } from "./hooks/useSnakeGame";
import { Difficulty, GameMode, SnakeSkin } from "./types/game";
import { Settings, Home, Apple } from "lucide-react";

function App() {
  const [difficulty, setDifficulty] = useState<Difficulty>("MEDIUM");
  const [gameMode, setGameMode] = useState<GameMode>("CLASSIC");
  const [snakeSkin, setSnakeSkin] = useState<SnakeSkin>("GREEN");
  const [showSettings, setShowSettings] = useState(false);

  const {
    snake,
    food,
    gameState,
    score,
    highScore,
    startGame,
    pauseGame,
    exitToMenu,
    handleDirectionChange,
  } = useSnakeGame(difficulty, gameMode);

  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    setDifficulty(newDifficulty);
    setShowSettings(false);
  };

  const handleGameModeChange = (newMode: GameMode) => {
    setGameMode(newMode);
  };

  const handleSnakeSkinChange = (newSkin: SnakeSkin) => {
    setSnakeSkin(newSkin);
  };

  const getDifficultyLabel = (value: Difficulty) =>
    value.charAt(0) + value.slice(1).toLowerCase();

  const getModeLabel = (value: GameMode) =>
    value.charAt(0) + value.slice(1).toLowerCase().replace("_", " ");

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 flex items-center justify-center py-6 px-4">
      <div className="w-full max-w-5xl flex flex-col gap-6 items-center">
        {/* Top title & difficulty/mode badge */}
        <header className="w-full flex flex-col items-center gap-2">
          <h1 className="text-4xl md:text-5xl font-extrabold text-green-800 drop-shadow-md">
            Snake Game
          </h1>

          {/* Difficulty selector button (menu only) */}
          {gameState === "MENU" && (
            <button
              onClick={() => setShowSettings(true)}
              className="inline-flex items-center gap-2 rounded-full bg-green-700 text-white px-4 py-1.5 text-xs md:text-sm shadow-md hover:bg-green-800 transition-colors"
            >
              <Settings className="w-4 h-4" />
              <span className="font-semibold">
                Difficulty: {getDifficultyLabel(difficulty)}
              </span>
            </button>
          )}

          {/* Mode + difficulty pill during game */}
          {gameState !== "MENU" && (
            <div className="inline-flex items-center gap-2 rounded-full bg-green-100 text-green-800 px-4 py-1.5 text-xs md:text-sm border border-green-200 shadow-sm">
              <span className="font-semibold">{getModeLabel(gameMode)}</span>
              <span className="h-3 w-px bg-green-300" />
              <span className="text-[11px] md:text-xs font-medium">
                {getDifficultyLabel(difficulty)} mode
              </span>
            </div>
          )}
        </header>

        {/* Difficulty modal */}
        {showSettings && gameState === "MENU" && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 space-y-4">
              <h3 className="text-xl font-bold text-green-800 mb-1">
                Select Difficulty
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                Pick how fast the snake moves. You can always change this later
                from the menu.
              </p>

              <div className="space-y-2">
                {(["EASY", "MEDIUM", "HARD"] as Difficulty[]).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => handleDifficultyChange(diff)}
                    className={`w-full px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-between ${
                      difficulty === diff
                        ? "bg-green-600 text-white shadow-lg ring-2 ring-green-300"
                        : "bg-green-50 text-green-900 hover:bg-green-100"
                    }`}
                  >
                    <span>{getDifficultyLabel(diff)}</span>
                    <span className="text-xs opacity-80">
                      {diff === "EASY" && "🐌 Chill speed"}
                      {diff === "MEDIUM" && "🐍 Classic"}
                      {diff === "HARD" && "🚀 Very fast"}
                    </span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowSettings(false)}
                className="w-full mt-2 px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-semibold text-sm transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* MAIN AREA: board + sidebar */}
        <main className="w-full flex flex-col gap-4 items-center">
          <div className="w-full flex flex-col lg:flex-row items-start justify-center gap-6">
            {/* Game board container */}
            <div className="relative w-full max-w-[720px] aspect-square rounded-2xl shadow-2xl">
              <GameBoard
                snake={snake}
                food={food}
                gameState={gameState}
                snakeSkin={snakeSkin}
              />

              {/* Overlays */}
              {gameState === "MENU" && (
                <Menu
                  onStart={startGame}
                  highScore={highScore}
                  gameMode={gameMode}
                  onGameModeChange={handleGameModeChange}
                  snakeSkin={snakeSkin}
                  onSnakeSkinChange={handleSnakeSkinChange}
                />
              )}

              {gameState === "PAUSED" && (
                <PauseMenu onResume={pauseGame} onExitToMenu={exitToMenu} />
              )}

              {gameState === "GAME_OVER" && (
                <GameOver
                  score={score}
                  highScore={highScore}
                  onRestart={startGame}
                />
              )}
            </div>

            {/* Sidebar HUD – right of board on desktop */}
            {gameState !== "MENU" && (
              <aside className="hidden lg:flex flex-col gap-4 min-w-[190px] items-stretch">
                {/* ScoreBoard */}
                <ScoreBoard score={score} highScore={highScore} />

                {/* Apple Score Guide */}
                <div className="mt-1 bg-white/70 backdrop-blur-md border border-green-200 rounded-xl shadow-sm px-3 py-3 flex flex-col gap-3">
                  {/* Normal Apple */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Apple className="w-4 h-4 text-red-500 fill-red-500 drop-shadow-md" />
                      <span className="text-green-900 font-semibold">
                        Normal
                      </span>
                    </div>
                    <span className="text-green-800 font-bold">10 pts</span>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-green-200/60" />

                  {/* Bonus Apple */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Apple className="w-4 h-4 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_6px_#FFD700]" />
                      <span className="text-green-900 font-semibold">
                        Bonus
                      </span>
                    </div>
                    <span className="text-yellow-600 font-bold">20 pts</span>
                  </div>
                </div>

                {/* Exit button */}
                <button
                  onClick={exitToMenu}
                  className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-xl font-semibold shadow-lg text-sm transition-all"
                >
                  <Home className="w-4 h-4" />
                  Exit to Menu
                </button>
              </aside>
            )}
          </div>

          {/* Mobile HUD (Score + Exit + Apple Guide) */}
          {gameState !== "MENU" && (
            <>
              <div className="flex lg:hidden w-full items-center justify-between gap-4">
                <button
                  onClick={exitToMenu}
                  className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-xl font-semibold shadow-lg text-sm transition-all"
                >
                  <Home className="w-4 h-4" />
                  Exit to Menu
                </button>
                <ScoreBoard score={score} highScore={highScore} />
              </div>

              {/* Apple Score Guide (Mobile) */}
              <div className="lg:hidden w-full flex items-center justify-center gap-6 text-green-900 text-xs mt-1">
                <div className="flex items-center gap-1.5 bg-white/70 px-2 py-1 rounded-lg shadow-sm border border-green-200">
                  <Apple className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                  <span className="font-semibold">10</span>
                </div>

                <div className="flex items-center gap-1.5 bg-white/70 px-2 py-1 rounded-lg shadow-sm border border-green-200">
                  <Apple className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_4px_#FFD700]" />
                  <span className="font-semibold">20</span>
                </div>
              </div>
            </>
          )}

          {/* Mobile controls */}
          <div className="w-full min-h-[100px] flex items-center justify-center md:hidden">
            {gameState === "PLAYING" && (
              <div className="flex flex-col items-center gap-3">
                <Controls onDirectionChange={handleDirectionChange} />
                <button
                  onClick={pauseGame}
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-2 rounded-full font-semibold shadow-lg transition-all text-sm"
                >
                  Pause
                </button>
              </div>
            )}
          </div>
        </main>

        {/* Footer helper text */}
        <footer className="w-full text-center h-[32px] flex items-center justify-center text-green-700 text-xs md:text-sm">
          <p className="font-medium">
            🎮 Arrow Keys or WASD • ⏸️ ESC/P to Pause
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
