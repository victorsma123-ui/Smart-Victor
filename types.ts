
export enum CommandType {
  MOVE_FORWARD = 'MOVE_FORWARD',
  TURN_LEFT = 'TURN_LEFT',
  TURN_RIGHT = 'TURN_RIGHT',
  LOOP = 'LOOP',
}

export interface Command {
  id: string;
  type: CommandType;
  value?: number; // For loops
  subCommands?: Command[]; // For nested commands in loops
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface Position {
  x: number;
  y: number;
}

export interface Level {
  id: number;
  title: string;
  description: string;
  gridSize: number;
  startPos: Position;
  startDir: Direction;
  goalPos: Position;
  obstacles: Position[];
  availableCommands: CommandType[];
  tutorialHint: string;
}

export interface GameState {
  currentLevel: number;
  robotPos: Position;
  robotDir: Direction;
  isExecuting: boolean;
  commands: Command[];
  success: boolean;
  error?: string;
}
