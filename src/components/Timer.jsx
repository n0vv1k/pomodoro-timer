import { formatTime } from '../utils/formatTime';

function Timer({
    secondsLeft,
    mode,
    workDuration,
    shortBreakDuration,
    longBreakDuration,
}) {
    let totalSeconds = workDuration * 60;
    let label = 'Время работы';
    let progressClass = 'progress-ring-progress progress-work';

    if (mode === 'shortBreak') {
        totalSeconds = shortBreakDuration * 60;
        label = 'Короткий перерыв';
        progressClass = 'progress-ring-progress progress-break';
    }

    if (mode === 'longBreak') {
        totalSeconds = longBreakDuration * 60;
        label = 'Длинный перерыв';
        progressClass = 'progress-ring-progress progress-long-break';
    }

    const progress = secondsLeft / totalSeconds;

    const radius = 110;
    const stroke = 10;
    const normalizedRadius = radius - stroke / 2;
    const circumference = 2 * Math.PI * normalizedRadius;
    const strokeDashoffset = circumference * (1 - progress);

    return (
        <div className="timer-wrapper">
            <svg
                className="progress-ring"
                width={radius * 2}
                height={radius * 2}
            >
                <circle
                    className="progress-ring-bg"
                    strokeWidth={stroke}
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                />
                <circle
                    className={progressClass}
                    strokeWidth={stroke}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                />
            </svg>

            <div className="timer-content">
                <div className="timer-label">{label}</div>
                <div className="timer">{formatTime(secondsLeft)}</div>
            </div>
        </div>
    );
}

export default Timer;