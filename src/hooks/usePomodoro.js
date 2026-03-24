import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'pomodoro-state';

export function usePomodoro() {
    const [workDuration, setWorkDuration] = useState(25);
    const [shortBreakDuration, setShortBreakDuration] = useState(5);
    const [longBreakDuration, setLongBreakDuration] = useState(15);

    const [mode, setMode] = useState('work');
    const [secondsLeft, setSecondsLeft] = useState(25 * 60);
    const [isRunning, setIsRunning] = useState(false);
    const [completedSessions, setCompletedSessions] = useState(0);

    const audioRef = useRef(null);
    const zeroHandledRef = useRef(false);

    useEffect(() => {
        audioRef.current = new Audio('/alarm.mp3');
    }, []);

    useEffect(() => {
        const savedState = localStorage.getItem(STORAGE_KEY);
        if (!savedState) return;

        const parsedState = JSON.parse(savedState);

        const savedWorkDuration = parsedState.workDuration ?? 25;
        const savedShortBreakDuration = parsedState.shortBreakDuration ?? 5;
        const savedLongBreakDuration = parsedState.longBreakDuration ?? 15;
        const savedMode = parsedState.mode ?? 'work';

        const getModeSeconds = (currentMode) => {
            if (currentMode === 'work') return savedWorkDuration * 60;
            if (currentMode === 'shortBreak') return savedShortBreakDuration * 60;
            return savedLongBreakDuration * 60;
        };

        setWorkDuration(savedWorkDuration);
        setShortBreakDuration(savedShortBreakDuration);
        setLongBreakDuration(savedLongBreakDuration);
        setMode(savedMode);
        setSecondsLeft(parsedState.secondsLeft ?? getModeSeconds(savedMode));
        setIsRunning(parsedState.isRunning ?? false);
        setCompletedSessions(parsedState.completedSessions ?? 0);
    }, []);

    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                workDuration,
                shortBreakDuration,
                longBreakDuration,
                mode,
                secondsLeft,
                isRunning,
                completedSessions,
            })
        );
    }, [
        workDuration,
        shortBreakDuration,
        longBreakDuration,
        mode,
        secondsLeft,
        isRunning,
        completedSessions,
    ]);

    const playAlarm = () => {
        if (!audioRef.current) return;

        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => { });
    };

    const getModeSeconds = (currentMode) => {
        if (currentMode === 'work') return workDuration * 60;
        if (currentMode === 'shortBreak') return shortBreakDuration * 60;
        return longBreakDuration * 60;
    };

    const start = () => {
        setIsRunning(true);
    };

    const pause = () => {
        setIsRunning(false);
    };

    const reset = () => {
        setIsRunning(false);
        zeroHandledRef.current = false;
        setSecondsLeft(getModeSeconds(mode));
    };

    const resetStats = () => {
        setCompletedSessions(0);
    };

    const changeMode = (newMode) => {
        setIsRunning(false);
        zeroHandledRef.current = false;
        setMode(newMode);
        setSecondsLeft(getModeSeconds(newMode));
    };

    const changeWorkDuration = (value) => {
        if (!value || value < 1) return;

        setWorkDuration(value);

        if (mode === 'work') {
            setIsRunning(false);
            zeroHandledRef.current = false;
            setSecondsLeft(value * 60);
        }
    };

    const changeShortBreakDuration = (value) => {
        if (!value || value < 1) return;

        setShortBreakDuration(value);

        if (mode === 'shortBreak') {
            setIsRunning(false);
            zeroHandledRef.current = false;
            setSecondsLeft(value * 60);
        }
    };

    const changeLongBreakDuration = (value) => {
        if (!value || value < 1) return;

        setLongBreakDuration(value);

        if (mode === 'longBreak') {
            setIsRunning(false);
            zeroHandledRef.current = false;
            setSecondsLeft(value * 60);
        }
    };

    useEffect(() => {
        if (!isRunning || secondsLeft <= 0) return;

        const timeout = setTimeout(() => {
            setSecondsLeft((prev) => prev - 1);
        }, 1000);

        return () => clearTimeout(timeout);
    }, [isRunning, secondsLeft]);

    useEffect(() => {
        if (secondsLeft > 0) {
            zeroHandledRef.current = false;
            return;
        }

        if (!isRunning) return;
        if (zeroHandledRef.current) return;

        zeroHandledRef.current = true;

        playAlarm();

        if (mode === 'work') {
            const nextCompletedSessions = completedSessions + 1;
            setCompletedSessions(nextCompletedSessions);

            const nextMode =
                nextCompletedSessions % 4 === 0 ? 'longBreak' : 'shortBreak';

            setMode(nextMode);
            setSecondsLeft(getModeSeconds(nextMode));
            return;
        }

        setMode('work');
        setSecondsLeft(getModeSeconds('work'));
    }, [
        secondsLeft,
        isRunning,
        mode,
        completedSessions,
        workDuration,
        shortBreakDuration,
        longBreakDuration,
    ]);

    return {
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
    };
}