function Stats({ completedSessions, onResetStats }) {
    return (
        <div className="stats">
            <p className="stats-text">
                Завершено сессий: <span>{completedSessions}</span>
            </p>

            <button className="stats-btn" onClick={onResetStats}>
                Сбросить статистику
            </button>
        </div>
    );
}

export default Stats;