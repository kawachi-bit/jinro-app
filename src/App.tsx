import { useState } from 'react';
import './App.css';
import { assignRoles, checkWinner } from './gameLogic';
import SetupScreen from './screens/SetupScreen';
import RevealScreen from './screens/RevealScreen';
import NightScreen from './screens/NightScreen';
import MorningScreen from './screens/MorningScreen';
import DayScreen from './screens/DayScreen';
import VoteScreen from './screens/VoteScreen';
import ResultScreen from './screens/ResultScreen';
import type { GameState, Player, RoleId } from './types';

const INITIAL_STATE: GameState = {
  players: [],
  dayCount: 1,
  phase: 'setup',
  lastExecuted: null,
  lastKilled: null,
  winner: null,
};

function App() {
  const [state, setState] = useState<GameState>(INITIAL_STATE);

  function handleStart(names: string[], composition: Partial<Record<RoleId, number>>) {
    const players = assignRoles(names, composition);
    setState({
      players,
      dayCount: 1,
      phase: 'reveal',
      lastExecuted: null,
      lastKilled: null,
      winner: null,
    });
  }

  function handleRevealDone() {
    setState((s) => ({ ...s, phase: 'night' }));
  }

  function handleNightComplete({ killed }: { killed: Player | null }) {
    setState((s) => {
      const players = s.players.map((p) =>
        killed && p.id === killed.id ? { ...p, alive: false } : p,
      );
      const winner = checkWinner(players);
      return {
        ...s,
        players,
        lastKilled: killed,
        winner,
        phase: winner ? 'result' : 'morning',
      };
    });
  }

  function handleMorningContinue() {
    setState((s) => ({ ...s, phase: 'day' }));
  }

  function handleProceedToVote() {
    setState((s) => ({ ...s, phase: 'vote' }));
  }

  function handleExecute(executed: Player | null) {
    setState((s) => {
      const players = s.players.map((p) =>
        executed && p.id === executed.id ? { ...p, alive: false } : p,
      );
      const winner = checkWinner(players);
      return {
        ...s,
        players,
        lastExecuted: executed,
        winner,
        dayCount: s.dayCount + 1,
        phase: winner ? 'result' : 'night',
      };
    });
  }

  function handleRestart() {
    setState(INITIAL_STATE);
  }

  switch (state.phase) {
    case 'setup':
      return <SetupScreen onStart={handleStart} />;
    case 'reveal':
      return <RevealScreen players={state.players} onDone={handleRevealDone} />;
    case 'night':
      return (
        <NightScreen
          players={state.players}
          dayCount={state.dayCount}
          onComplete={handleNightComplete}
        />
      );
    case 'morning':
      return (
        <MorningScreen
          dayCount={state.dayCount}
          killed={state.lastKilled}
          lastExecuted={state.lastExecuted}
          mediumAlive={state.players.some((p) => p.role === 'medium' && p.alive)}
          onContinue={handleMorningContinue}
        />
      );
    case 'day':
      return (
        <DayScreen
          dayCount={state.dayCount}
          players={state.players}
          onProceedToVote={handleProceedToVote}
        />
      );
    case 'vote':
      return (
        <VoteScreen dayCount={state.dayCount} players={state.players} onExecute={handleExecute} />
      );
    case 'result':
      return (
        <ResultScreen winner={state.winner!} players={state.players} onRestart={handleRestart} />
      );
    default:
      return null;
  }
}

export default App;
