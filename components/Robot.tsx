
import React from 'react';
import { Direction, Position } from '../types';
import { GRID_CELL_SIZE } from '../constants';

interface RobotProps {
  position: Position;
  direction: Direction;
}

const Robot: React.FC<RobotProps> = ({ position, direction }) => {
  const rotation = {
    UP: 'rotate-0',
    RIGHT: 'rotate-90',
    DOWN: 'rotate-180',
    LEFT: '-rotate-90',
  }[direction];

  return (
    <div 
      className={`absolute transition-all duration-500 ease-in-out z-10`}
      style={{
        width: GRID_CELL_SIZE,
        height: GRID_CELL_SIZE,
        left: position.x * GRID_CELL_SIZE,
        top: position.y * GRID_CELL_SIZE,
      }}
    >
      <div className={`w-full h-full p-2 flex items-center justify-center transform ${rotation} transition-transform duration-300`}>
        <div className="relative w-12 h-12 bg-blue-500 rounded-lg shadow-lg flex flex-col items-center justify-center border-2 border-blue-700">
            {/* Eyes */}
            <div className="flex gap-2 mb-1">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            </div>
            {/* Mouth/Panel */}
            <div className="w-6 h-1 bg-blue-300 rounded"></div>
            {/* Antenna */}
            <div className="absolute -top-3 w-1 h-3 bg-blue-700">
                <div className="absolute -top-1 -left-1 w-3 h-3 bg-red-500 rounded-full animate-bounce"></div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Robot;
