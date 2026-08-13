import { useEffect, useRef, useState } from 'react';

interface TimerProps {
  seconds: number;
}

function formatTime(total: number): string {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function Timer({ seconds }: TimerProps) {
  const [remaining, setRemaining] = useState(seconds);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    setRemaining(seconds);
    setRunning(false);
  }, [seconds]);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [running]);

  return (
    <div className="timer">
      <div className={`timer-display ${remaining === 0 ? 'timer-done' : ''}`}>
        {formatTime(remaining)}
      </div>
      <div className="timer-controls">
        <button
          className="btn btn-small"
          onClick={() => setRunning((r) => !r)}
          disabled={remaining === 0}
        >
          {running ? '一時停止' : '開始'}
        </button>
        <button className="btn btn-small" onClick={() => setRemaining(seconds)}>
          リセット
        </button>
        <button className="btn btn-small" onClick={() => setRemaining((r) => r + 30)}>
          +30秒
        </button>
      </div>
    </div>
  );
}
