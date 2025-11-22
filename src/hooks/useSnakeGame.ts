import { useState, useEffect, useCallback, useRef } from 'react';
import {
  Position,
  Direction,
  GameState,
  Difficulty,
  GameMode,
  Food,
  GRID_SIZE,
  DIFFICULTY_SPEEDS,
} from '../types/game';
import {
  getRandomPosition,
  checkCollision,
  checkBoundaryCollision,
  getNewHead,
  isOppositeDirection,
  generateFood,
  generateBadFood,
} from '../utils/gameLogic';

const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];

const BONUS_SPAWN_CHANCE = 0.15; // 15% chance per food eaten

export const useSnakeGame = (difficulty: Difficulty, gameMode: GameMode) => {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>('UP');
  const [food, setFood] = useState<Food[]>([]);
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [score, setScore] = useState(0);
  const [foodEaten, setFoodEaten] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem(`highScore-${difficulty}-${gameMode}`);
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const directionRef = useRef(direction);
  const baseSpeed = DIFFICULTY_SPEEDS[difficulty];
  const [currentSpeed, setCurrentSpeed] = useState(baseSpeed);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  // Initialize food
  useEffect(() => {
    if (gameState === 'PLAYING' && food.length === 0) {
      setFood(generateFood(INITIAL_SNAKE, [], false));
    }
  }, [gameState, food.length]);

  const resetGame = useCallback(() => {
    const newSnake = INITIAL_SNAKE;
    setSnake(newSnake);
    setDirection('UP');
    directionRef.current = 'UP';
    setFood(generateFood(newSnake, [], false));
    setScore(0);
    setFoodEaten(0);
    setCurrentSpeed(baseSpeed);
  }, [baseSpeed]);

  const startGame = useCallback(() => {
    resetGame();
    setGameState('PLAYING');
  }, [resetGame]);

  const pauseGame = useCallback(() => {
    setGameState((prev) => (prev === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
  }, []);

  const exitToMenu = useCallback(() => {
    resetGame();
    setGameState('MENU');
  }, [resetGame]);

  const triggerDeath = useCallback(() => {
    setGameState('DYING');
    
    // Wait for death animation before showing game over
    setTimeout(() => {
      setGameState('GAME_OVER');
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem(`highScore-${difficulty}-${gameMode}`, score.toString());
      }
    }, 1000);
  }, [score, highScore, difficulty, gameMode]);

  const handleDirectionChange = useCallback((newDirection: Direction) => {
    setDirection((prevDirection) => {
      if (isOppositeDirection(prevDirection, newDirection)) {
        return prevDirection;
      }
      return newDirection;
    });
  }, []);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const gameLoop = setInterval(() => {
      setSnake((prevSnake) => {
        const currentDirection = directionRef.current;
        const head = prevSnake[0];
        const wrapWalls = gameMode === 'NO_WALLS';
        const newHead = getNewHead(head, currentDirection, wrapWalls);

        // Check boundary collision (only for modes with walls)
        if (gameMode !== 'NO_WALLS' && checkBoundaryCollision(newHead)) {
          triggerDeath();
          return prevSnake;
        }

        // Check self collision
        if (checkCollision(newHead, prevSnake)) {
          triggerDeath();
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check if any food is eaten
        const eatenFoodIndex = food.findIndex(
          f => newHead.x === f.position.x && newHead.y === f.position.y
        );

        if (eatenFoodIndex !== -1) {
          const eatenFood = food[eatenFoodIndex];
          
          // Handle bad food
          if (eatenFood.type === 'BAD') {
            triggerDeath();
            return prevSnake;
          }

          // Handle normal and bonus food
          const points = eatenFood.type === 'BONUS' ? 20 : 10;
          setScore(prev => prev + points);
          setFoodEaten(prev => prev + 1);

          // Remove eaten food
          const newFood = food.filter((_, idx) => idx !== eatenFoodIndex);
          
          // Add new normal food
          const shouldSpawnBonus = Math.random() < BONUS_SPAWN_CHANCE;
          const newFoodToAdd = generateFood(newSnake, newFood, shouldSpawnBonus);
          
          // In IMPOSSIBLE mode, add bad food
          if (gameMode === 'IMPOSSIBLE') {
            const badFoodCount = Math.min(Math.floor(foodEaten / 3) + 1, 5);
            const badFood = generateBadFood(newSnake, [...newFood, ...newFoodToAdd], badFoodCount);
            setFood([...newFood, ...newFoodToAdd, ...badFood]);
          } else {
            setFood([...newFood, ...newFoodToAdd]);
          }

          // In EXTREME mode, increase speed
          if (gameMode === 'EXTREME') {
            setCurrentSpeed(prev => Math.max(30, prev - 3));
          }
          
          // In IMPOSSIBLE mode, also increase speed
          if (gameMode === 'IMPOSSIBLE') {
            setCurrentSpeed(prev => Math.max(40, prev - 2));
          }
        } else {
          newSnake.pop();
        }

        return newSnake;
      });

      // Update bonus food timers
      setFood(prevFood => {
        return prevFood.map(f => {
          if (f.type === 'BONUS' && f.timer !== undefined) {
            const newTimer = f.timer - 1;
            return newTimer <= 0 ? null : { ...f, timer: newTimer };
          }
          return f;
        }).filter((f): f is Food => f !== null);
      });
    }, currentSpeed);

    return () => clearInterval(gameLoop);
  }, [gameState, food, currentSpeed, gameMode, foodEaten, triggerDeath]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameState === 'MENU') {
        if (e.key === ' ' || e.key === 'Enter') {
          startGame();
        }
        return;
      }

      if (gameState === 'GAME_OVER') {
        if (e.key === ' ' || e.key === 'Enter') {
          startGame();
        }
        return;
      }

      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        pauseGame();
        return;
      }

      if (gameState !== 'PLAYING') return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          handleDirectionChange('UP');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          handleDirectionChange('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          handleDirectionChange('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          handleDirectionChange('RIGHT');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState, handleDirectionChange, pauseGame, startGame]);

  return {
    snake,
    food,
    gameState,
    score,
    highScore,
    startGame,
    pauseGame,
    exitToMenu,
    resetGame,
    handleDirectionChange,
  };
};
