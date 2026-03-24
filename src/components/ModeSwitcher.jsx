function ModeSwitcher({ mode, onChangeMode }) {
    return (
        <div className="modes">
            <button
                className={`mode-btn ${mode === 'work' ? 'active' : ''}`}
                onClick={() => onChangeMode('work')}
            >
                Работа
            </button>

            <button
                className={`mode-btn ${mode === 'shortBreak' ? 'active' : ''}`}
                onClick={() => onChangeMode('shortBreak')}
            >
                Короткий перерыв
            </button>

            <button
                className={`mode-btn ${mode === 'longBreak' ? 'active' : ''}`}
                onClick={() => onChangeMode('longBreak')}
            >
                Длинный перерыв
            </button>
        </div>
    );
}

export default ModeSwitcher;