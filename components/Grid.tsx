
import React from 'react';
import { Level, Position, Direction } from '../types';
import { GRID_CELL_SIZE } from '../constants';
import Robot from './Robot';

interface GridProps {
  level: Level;
  robotPos: Position;
  robotDir: Direction;
}

const Grid: React.FC<GridProps> = ({ level, robotPos, robotDir }) => {
  const cells = [];
  for (let y = 0; y < level.gridSize; y++) {
    for (let x = 0; x < level.gridSize; x++) {
      const isObstacle = level.obstacles.some(o => o.x === x && o.y === y);
      const isGoal = level.goalPos.x === x && level.goalPos.y === y;
      
      cells.push(
        <div 
          key={`${x}-${y}`}
          className={`border border-blue-100 flex items-center justify-center relative
            ${isObstacle ? 'bg-slate-300' : 'bg-white/50'}
          `}
          style={{ width: GRID_CELL_SIZE, height: GRID_CELL_SIZE }}
        >
          {isGoal && (
            <div className="text-4xl animate-bounce">⭐</div>
          )}
          {isObstacle && (
            <div className="text-3xl">🪨</div>
          )}
        </div>
      );
    }
  }

  return (
    <div 
      className="relative border-4 border-blue-200 rounded-xl overflow-hidden shadow-2xl bg-sky-50"
      style={{ 
        width: level.gridSize * GRID_CELL_SIZE, 
        height: level.gridSize * GRID_CELL_SIZE,
        display: 'grid',
        gridTemplateColumns: `repeat(${level.gridSize}, ${GRID_CELL_SIZE}px)`
      }}
    >
      {cells}
      <Robot position={robotPos} direction={robotDir} />
    </div>
  );
};

export default Grid;
