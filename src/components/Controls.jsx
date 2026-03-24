function Controls({ isRunning, onStart, onPause, onReset }) {
    return (
        <div className="controls">
            {!isRunning ? (
                <button className="control-btn" onClick={onStart}>
                    Старт
                </button>
            ) : (
                <button className="control-btn" onClick={onPause}>
                    Пауза
                </button>
            )}

            <button className="control-btn" onClick={onReset}>
                Сброс
            </button>
        </div>
    );
}

export default Controls;