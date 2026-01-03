
import { Level, CommandType } from './types';

export const LEVELS: Level[] = [
  {
    id: 1,
    title: "The First Step",
    description: "Move Codey to the golden star!",
    gridSize: 5,
    startPos: { x: 0, y: 0 },
    startDir: 'RIGHT',
    goalPos: { x: 2, y: 0 },
    obstacles: [],
    availableCommands: [CommandType.MOVE_FORWARD],
    tutorialHint: "Click 'Forward' twice to reach the star!"
  },
  {
    id: 2,
    title: "Turning Around",
    description: "Codey needs to turn to reach the goal.",
    gridSize: 5,
    startPos: { x: 0, y: 0 },
    startDir: 'RIGHT',
    goalPos: { x: 2, y: 2 },
    obstacles: [],
    availableCommands: [CommandType.MOVE_FORWARD, CommandType.TURN_RIGHT, CommandType.TURN_LEFT],
    tutorialHint: "Move forward, turn right, and move forward again!"
  },
  {
    id: 3,
    title: "The Labyrinth",
    description: "Watch out for the space rocks!",
    gridSize: 5,
    startPos: { x: 0, y: 4 },
    startDir: 'UP',
    goalPos: { x: 4, y: 0 },
    obstacles: [
      { x: 1, y: 1 }, { x: 1, y: 2 }, { x: 1, y: 3 },
      { x: 3, y: 1 }, { x: 3, y: 2 }, { x: 3, y: 3 }
    ],
    availableCommands: [CommandType.MOVE_FORWARD, CommandType.TURN_RIGHT, CommandType.TURN_LEFT],
    tutorialHint: "Snake through the path to find the treasure!"
  },
  {
    id: 4,
    title: "Loop de Loop",
    description: "It's a long walk! Use a loop to save space.",
    gridSize: 6,
    startPos: { x: 0, y: 5 },
    startDir: 'RIGHT',
    goalPos: { x: 5, y: 5 },
    obstacles: [],
    availableCommands: [CommandType.MOVE_FORWARD, CommandType.LOOP],
    tutorialHint: "A loop repeats commands. Try repeating 'Forward' 5 times!"
  }
];

export const GRID_CELL_SIZE = 80;
