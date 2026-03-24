import './index.css';
import Controls from './components/Controls';
import ModeSwitcher from './components/ModeSwitcher';
import Settings from './components/Settings';
import Stats from './components/Stats';
import Timer from './components/Timer';
import { usePomodoro } from './hooks/usePomodoro';

function App() {
  const {
    mode,
    secondsLeft,
    isRunning,
    workDuration,
    shortBreakDuration,
    longBreakDuration,
    completedSessions,
    start,
    pause,
    reset,
    resetStats,
    changeMode,
    changeWorkDuration,
    changeShortBreakDuration,
    changeLongBreakDuration,
  } = usePomodoro();

  return (
    <div className="app">
      <div className="pomodoro-card">
        <h1 className="title">Таймер Помодоро</h1>

        <ModeSwitcher mode={mode} onChangeMode={changeMode} />

        <Timer
          secondsLeft={secondsLeft}
          mode={mode}
          workDuration={workDuration}
          shortBreakDuration={shortBreakDuration}
          longBreakDuration={longBreakDuration}
        />

        <Controls
          isRunning={isRunning}
          onStart={start}
          onPause={pause}
          onReset={reset}
        />

        <Settings
          workDuration={workDuration}
          shortBreakDuration={shortBreakDuration}
          longBreakDuration={longBreakDuration}
          onWorkDurationChange={changeWorkDuration}
          onShortBreakDurationChange={changeShortBreakDuration}
          onLongBreakDurationChange={changeLongBreakDuration}
        />

        <Stats
          completedSessions={completedSessions}
          onResetStats={resetStats}
        />
      </div>
    </div>
  );
}

export default App;