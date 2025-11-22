import { Position, Direction, GRID_SIZE, Food } from '../types/game';

export const getRandomPosition = (excludePositions: Position[] = []): Position => {
  let position: Position;
  do {
    position = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (
    excludePositions.some(
      (pos) => pos.x === position.x && pos.y === position.y
    )
  );
  return position;
};

export const checkCollision = (head: Position, snake: Position[]): boolean => {
  return snake.some((segment, index) => 
    index !== 0 && segment.x === head.x && segment.y === head.y
  );
};

export const checkBoundaryCollision = (head: Position): boolean => {
  return head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE;
};

export const wrapPosition = (position: Position): Position => {
  return {
    x: ((position.x % GRID_SIZE) + GRID_SIZE) % GRID_SIZE,
    y: ((position.y % GRID_SIZE) + GRID_SIZE) % GRID_SIZE,
  };
};

export const getNewHead = (head: Position, direction: Direction, wrapWalls: boolean = false): Position => {
  const newHead = { ...head };
  switch (direction) {
    case 'UP':
      newHead.y -= 1;
      break;
    case 'DOWN':
      newHead.y += 1;
      break;
    case 'LEFT':
      newHead.x -= 1;
      break;
    case 'RIGHT':
      newHead.x += 1;
      break;
  }
  
  return wrapWalls ? wrapPosition(newHead) : newHead;
};

export const isOppositeDirection = (dir1: Direction, dir2: Direction): boolean => {
  return (
    (dir1 === 'UP' && dir2 === 'DOWN') ||
    (dir1 === 'DOWN' && dir2 === 'UP') ||
    (dir1 === 'LEFT' && dir2 === 'RIGHT') ||
    (dir1 === 'RIGHT' && dir2 === 'LEFT')
  );
};

export const generateFood = (
  snake: Position[],
  existingFood: Food[],
  includeBonus: boolean = false
): Food[] => {
  // Always ensure there is at least one normal food on the board
  // and optionally one bonus food. Bonus food uses a short timer.
  const newFood: Food[] = [];

  const hasNormal = existingFood.some(f => f.type === 'NORMAL');
  const hasBonus = existingFood.some(f => f.type === 'BONUS');

  // Helper to sample a new position that does not collide with snake,
  // existing food, or any newly added food in this call.
  const getSafePosition = (): Position => {
    const occupied = [
      ...snake,
      ...existingFood.map(f => f.position),
      ...newFood.map(f => f.position),
    ];
    return getRandomPosition(occupied);
  };

  // Make sure there is always one normal apple
  if (!hasNormal) {
    newFood.push({
      position: getSafePosition(),
      type: 'NORMAL',
    });
  }

  // Optionally spawn a bonus apple, but only if there isn't one already
  if (includeBonus && !hasBonus) {
    newFood.push({
      position: getSafePosition(),
      type: 'BONUS',
      // 30 ticks ≈ 3 seconds at normal speed
      timer: 30,
    });
  }

  return newFood;
};

export const generateBadFood = (snake: Position[], existingFood: Food[], count: number = 1): Food[] => {
  const allPositions = [...snake, ...existingFood.map(f => f.position)];
  const badFood: Food[] = [];
  
  for (let i = 0; i < count; i++) {
    const position = getRandomPosition([...allPositions, ...badFood.map(f => f.position)]);
    badFood.push({ position, type: 'BAD' });
  }
  
  return badFood;
};
