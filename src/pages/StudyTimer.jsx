import { useState, useEffect } from 'react';
import './StudyTimer.css';

function StudyTimer() {
  const [mode, setMode] = useState('study');

  const [timeLeft, setTimeLeft] = useState(25 * 60);

  const [isRunning, setIsRunning] = useState(false);

  const [completedSessions, setCompletedSessions] = useState(0);

  const duration = mode === 'study' ? 25 * 60 : 5 * 60;

  // Countdown Effect
  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          return 0;
        }

        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  // Timer Completion Effect
  useEffect(() => {
    if (timeLeft === 0) {
      setIsRunning(false);

      if (mode === 'study') {
        setCompletedSessions(prev => prev + 1);
      }
    }
  }, [timeLeft, mode]);

  // Change Mode
  function changeMode(selectedMode) {
    setIsRunning(false);
    setMode(selectedMode);

    setTimeLeft(
      selectedMode === 'study' ? 25 * 60 : 5 * 60
    );
  }

  // Reset Timer
  function resetTimer() {
    setIsRunning(false);
    setTimeLeft(duration);
  }

  // Format Time
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <section className="study-timer">

      <h2>Study Timer</h2>

      <p>Stay focused and manage your time.</p>

      {/* Mode Selection */}
      <div className="mode-buttons">
        <button
          className={mode === 'study' ? 'active' : ''}
          onClick={() => changeMode('study')}
        >
          Study
        </button>

        <button
          className={mode === 'break' ? 'active' : ''}
          onClick={() => changeMode('break')}
        >
          Break
        </button>
      </div>

      {/* Timer Display */}
      <div className="timer-display">
        <h1>
          {String(minutes).padStart(2, '0')}:
          {String(seconds).padStart(2, '0')}
        </h1>

        <p>
          {isRunning ? 'Timer Running' : 'Timer Paused'}
        </p>
      </div>

      {/* Timer Controls */}
      <div className="timer-controls">

        <button
          onClick={() => setIsRunning(prev => !prev)}
          disabled={timeLeft === 0}
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>

        <button onClick={resetTimer}>
          Reset
        </button>

      </div>

      {/* Completed Sessions */}
      <div className="completed-sessions">
        <h3>Completed Study Sessions</h3>
        <h2>{completedSessions}</h2>
      </div>

    </section>
  );
}

export default StudyTimer;