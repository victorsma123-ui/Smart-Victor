
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Command, CommandType, GameState, Position, Direction, Level } from './types';
import { LEVELS } from './constants';
import Grid from './components/Grid';
import CodePanel from './components/CodePanel';
import { getAIHint, explainConcept } from './services/geminiService';

const App: React.FC = () => {
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [gameState, setGameState] = useState<GameState>({
    currentLevel: 1,
    robotPos: LEVELS[0].startPos,
    robotDir: LEVELS[0].startDir,
    isExecuting: false,
    commands: [],
    success: false,
  });
  const [aiHint, setAiHint] = useState<string>("");
  const [loadingHint, setLoadingHint] = useState(false);
  const [showConcept, setShowConcept] = useState<string | null>(null);
  const [conceptExplanation, setConceptExplanation] = useState("");

  const level = LEVELS[currentLevelIdx];

  useEffect(() => {
    // Reset game state when level changes
    setGameState({
      currentLevel: level.id,
      robotPos: level.startPos,
      robotDir: level.startDir,
      isExecuting: false,
      commands: [],
      success: false,
    });
    setAiHint(level.tutorialHint);
  }, [level]);

  const addCommand = (type: CommandType, value?: number) => {
    const newCmd: Command = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      value
    };
    setGameState(prev => ({
      ...prev,
      commands: [...prev.commands, newCmd]
    }));
  };

  const removeCommand = (id: string) => {
    setGameState(prev => ({
      ...prev,
      commands: prev.commands.filter(c => c.id !== id)
    }));
  };

  const clearCommands = () => {
    setGameState(prev => ({ ...prev, commands: [] }));
  };

  const handleAIHint = async () => {
    setLoadingHint(true);
    const hint = await getAIHint(level, gameState.commands, gameState.error);
    setAiHint(hint || "You're doing great! Keep thinking!");
    setLoadingHint(false);
  };

  const handleExplain = async (concept: string) => {
    setShowConcept(concept);
    setConceptExplanation("Thinking...");
    const text = await explainConcept(concept);
    setConceptExplanation(text || "It's magic!");
  };

  const runCode = async () => {
    setGameState(prev => ({ ...prev, isExecuting: true, error: undefined, success: false }));
    
    let currentPos = { ...level.startPos };
    // Fixed: Accessed startDir from level instead of non-existent robotDir
    let currentDir = level.startDir;
    
    // Flatten commands including loops
    const expandedCommands: CommandType[] = [];
    gameState.commands.forEach(cmd => {
      if (cmd.type === CommandType.LOOP) {
        const repeatCount = cmd.value || 1;
        // In this simple version, loops only repeat the *immediately previous* non-loop command
        // or we could support sub-commands. For simplicity for kids, let's assume it repeats 
        // the "Forward" command if that's all they have.
        // Actually, let's make it repeat the command added RIGHT BEFORE it for simplicity.
        const prevCmd = gameState.commands[gameState.commands.indexOf(cmd) - 1];
        if (prevCmd && prevCmd.type !== CommandType.LOOP) {
          for(let i = 0; i < repeatCount - 1; i++) { // -1 because it's already there once
             expandedCommands.push(prevCmd.type);
          }
        }
      } else {
        expandedCommands.push(cmd.type);
      }
    });

    for (const cmdType of expandedCommands) {
      // Simulate execution step
      await new Promise(resolve => setTimeout(resolve, 600));

      let nextPos = { ...currentPos };
      let nextDir = currentDir;

      if (cmdType === CommandType.MOVE_FORWARD) {
        if (currentDir === 'UP') nextPos.y -= 1;
        if (currentDir === 'DOWN') nextPos.y += 1;
        if (currentDir === 'LEFT') nextPos.x -= 1;
        if (currentDir === 'RIGHT') nextPos.x += 1;
      } else if (cmdType === CommandType.TURN_LEFT) {
        const dirs: Direction[] = ['UP', 'LEFT', 'DOWN', 'RIGHT'];
        nextDir = dirs[(dirs.indexOf(currentDir) + 1) % 4];
      } else if (cmdType === CommandType.TURN_RIGHT) {
        const dirs: Direction[] = ['UP', 'RIGHT', 'DOWN', 'LEFT'];
        nextDir = dirs[(dirs.indexOf(currentDir) + 1) % 4];
      }

      // Check bounds
      if (nextPos.x < 0 || nextPos.x >= level.gridSize || nextPos.y < 0 || nextPos.y >= level.gridSize) {
        setGameState(prev => ({ ...prev, isExecuting: false, error: "Ouch! Codey hit a wall!" }));
        return;
      }

      // Check obstacles
      if (level.obstacles.some(o => o.x === nextPos.x && o.y === nextPos.y)) {
        setGameState(prev => ({ ...prev, isExecuting: false, error: "Oh no! Codey crashed into a rock!" }));
        return;
      }

      currentPos = nextPos;
      currentDir = nextDir;
      setGameState(prev => ({ ...prev, robotPos: currentPos, robotDir: currentDir }));
    }

    // Check success
    if (currentPos.x === level.goalPos.x && currentPos.y === level.goalPos.y) {
      setGameState(prev => ({ ...prev, isExecuting: false, success: true }));
    } else {
      setGameState(prev => ({ ...prev, isExecuting: false, error: "Almost there! Try again." }));
    }
  };

  const nextLevel = () => {
    if (currentLevelIdx < LEVELS.length - 1) {
      setCurrentLevelIdx(prev => prev + 1);
    } else {
      alert("YOU BEAT ALL LEVELS! YOU ARE A MASTER CODER! 🎉");
      setCurrentLevelIdx(0);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center gap-6">
      {/* Header */}
      <header className="w-full max-w-6xl flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-heading text-blue-600 flex items-center gap-2">
            CodeQuest <span className="text-2xl">🤖</span>
          </h1>
          <p className="text-slate-500 font-semibold">Level {level.id}: {level.title}</p>
        </div>
        <div className="flex gap-2">
          {['Sequencing', 'Loops', 'Debugging'].map(concept => (
            <button 
              key={concept}
              onClick={() => handleExplain(concept)}
              className="hidden md:block bg-white px-4 py-2 rounded-full shadow-sm text-sm border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              What is {concept}?
            </button>
          ))}
        </div>
      </header>

      {/* Main Game Area */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Grid and Status */}
        <div className="lg:col-span-7 flex flex-col items-center gap-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border-4 border-blue-100 w-full flex flex-col items-center">
            <h2 className="text-xl font-bold mb-4 text-slate-700">{level.description}</h2>
            <Grid level={level} robotPos={gameState.robotPos} robotDir={gameState.robotDir} />
          </div>

          {/* Feedback & AI Box */}
          <div className="w-full bg-blue-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 text-8xl opacity-20 transform -rotate-12">🤖</div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-2">
                <span className="font-heading text-lg">Codey says:</span>
                <button 
                  onClick={handleAIHint}
                  disabled={loadingHint}
                  className="bg-blue-400 hover:bg-blue-300 text-xs px-3 py-1 rounded-full uppercase tracking-wider font-bold"
                >
                  {loadingHint ? "Thinking..." : "Get New Hint"}
                </button>
              </div>
              <p className="text-lg leading-snug min-h-[3rem]">
                {gameState.error ? (
                  <span className="text-yellow-300 font-bold">{gameState.error}</span>
                ) : gameState.success ? (
                  <span className="text-green-300 font-bold">HOORAY! You reached the star! 🌟</span>
                ) : (
                  aiHint
                )}
              </p>
              
              {gameState.success && (
                <button 
                  onClick={nextLevel}
                  className="mt-4 bg-green-400 hover:bg-green-300 text-green-900 font-bold py-2 px-6 rounded-full shadow-lg transition-all animate-bounce"
                >
                  NEXT LEVEL →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Code Panel */}
        <div className="lg:col-span-5">
          <CodePanel 
            commands={gameState.commands}
            availableCommands={level.availableCommands}
            onAddCommand={addCommand}
            onRemoveCommand={removeCommand}
            onClear={clearCommands}
            onRun={runCode}
            isExecuting={gameState.isExecuting}
          />
        </div>
      </main>

      {/* Concept Modal */}
      {showConcept && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border-t-8 border-purple-500 animate-in zoom-in-95">
            <h3 className="text-2xl font-heading text-purple-600 mb-4">{showConcept}</h3>
            <p className="text-lg text-slate-700 mb-6">{conceptExplanation}</p>
            <button 
              onClick={() => setShowConcept(null)}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-3 rounded-2xl transition-colors"
            >
              Got it! 👍
            </button>
          </div>
        </div>
      )}

      {/* Footer Instructions */}
      <footer className="w-full max-w-6xl text-center text-slate-400 text-sm mt-8">
        Built for Future Master Coders • Powered by Gemini AI Mentor
      </footer>
    </div>
  );
};

export default App;
