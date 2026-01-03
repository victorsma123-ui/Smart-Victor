
import React from 'react';
import { Command, CommandType } from '../types';

interface CodePanelProps {
  commands: Command[];
  availableCommands: CommandType[];
  onAddCommand: (type: CommandType, value?: number) => void;
  onRemoveCommand: (id: string) => void;
  onClear: () => void;
  onRun: () => void;
  isExecuting: boolean;
}

const CodePanel: React.FC<CodePanelProps> = ({ 
  commands, 
  availableCommands, 
  onAddCommand, 
  onRemoveCommand,
  onClear,
  onRun,
  isExecuting 
}) => {
  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-xl border-4 border-purple-200 overflow-hidden">
      <div className="bg-purple-500 p-4 text-white font-heading text-xl flex justify-between items-center">
        <span>Your Program</span>
        <button 
          onClick={onClear}
          className="text-sm bg-purple-700 hover:bg-purple-800 px-3 py-1 rounded-full transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-2 bg-slate-50 min-h-[300px]">
        {commands.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 italic text-center p-8">
            <p>Your program is empty!</p>
            <p className="text-sm">Click buttons below to add blocks.</p>
          </div>
        ) : (
          commands.map((cmd, idx) => (
            <div 
              key={cmd.id}
              className={`flex items-center gap-3 p-3 rounded-lg shadow-sm border-l-4 transition-all animate-in slide-in-from-left-2
                ${cmd.type === CommandType.MOVE_FORWARD ? 'bg-blue-100 border-blue-500' : ''}
                ${cmd.type === CommandType.TURN_RIGHT || cmd.type === CommandType.TURN_LEFT ? 'bg-orange-100 border-orange-500' : ''}
                ${cmd.type === CommandType.LOOP ? 'bg-pink-100 border-pink-500' : ''}
              `}
            >
              <span className="font-bold text-slate-500 w-4">{idx + 1}.</span>
              <span className="flex-1 font-semibold text-slate-700">
                {cmd.type === CommandType.MOVE_FORWARD && "Move Forward 🚀"}
                {cmd.type === CommandType.TURN_LEFT && "Turn Left ↺"}
                {cmd.type === CommandType.TURN_RIGHT && "Turn Right ↻"}
                {cmd.type === CommandType.LOOP && `Repeat ${cmd.value} times 🔁`}
              </span>
              <button 
                onClick={() => onRemoveCommand(cmd.id)}
                className="text-red-400 hover:text-red-600 p-1"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      <div className="p-4 bg-slate-100 border-t-2 border-slate-200">
        <div className="grid grid-cols-2 gap-2 mb-4">
          {availableCommands.map(type => (
            <button
              key={type}
              disabled={isExecuting}
              onClick={() => {
                if (type === CommandType.LOOP) {
                   const val = prompt("How many times should we repeat?", "2");
                   if (val) onAddCommand(type, parseInt(val));
                } else {
                   onAddCommand(type);
                }
              }}
              className={`py-2 px-3 rounded-xl font-bold text-white transition-all transform active:scale-95 disabled:opacity-50
                ${type === CommandType.MOVE_FORWARD ? 'bg-blue-500 hover:bg-blue-600' : ''}
                ${type === CommandType.TURN_LEFT || type === CommandType.TURN_RIGHT ? 'bg-orange-500 hover:bg-orange-600' : ''}
                ${type === CommandType.LOOP ? 'bg-pink-500 hover:bg-pink-600' : ''}
              `}
            >
              {type === CommandType.MOVE_FORWARD && "Forward"}
              {type === CommandType.TURN_LEFT && "Left"}
              {type === CommandType.TURN_RIGHT && "Right"}
              {type === CommandType.LOOP && "Loop"}
            </button>
          ))}
        </div>

        <button
          onClick={onRun}
          disabled={isExecuting || commands.length === 0}
          className="w-full py-4 bg-green-500 hover:bg-green-600 disabled:bg-slate-400 text-white font-heading text-2xl rounded-2xl shadow-lg transition-all transform active:scale-95"
        >
          {isExecuting ? "Executing..." : "RUN CODE! ▶️"}
        </button>
      </div>
    </div>
  );
};

export default CodePanel;
