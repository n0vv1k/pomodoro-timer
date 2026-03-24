function Settings({
    workDuration,
    shortBreakDuration,
    longBreakDuration,
    onWorkDurationChange,
    onShortBreakDurationChange,
    onLongBreakDurationChange,
}) {
    return (
        <div className="settings">
            <div className="setting-group">
                <label className="setting-label" htmlFor="work-duration">
                    Работа (мин)
                </label>
                <input
                    id="work-duration"
                    className="setting-input"
                    type="number"
                    min="1"
                    max="90"
                    value={workDuration}
                    onChange={(e) => onWorkDurationChange(Number(e.target.value))}
                />
            </div>

            <div className="setting-group">
                <label className="setting-label" htmlFor="short-break-duration">
                    Короткий перерыв (мин)
                </label>
                <input
                    id="short-break-duration"
                    className="setting-input"
                    type="number"
                    min="1"
                    max="30"
                    value={shortBreakDuration}
                    onChange={(e) => onShortBreakDurationChange(Number(e.target.value))}
                />
            </div>

            <div className="setting-group">
                <label className="setting-label" htmlFor="long-break-duration">
                    Длинный перерыв (мин)
                </label>
                <input
                    id="long-break-duration"
                    className="setting-input"
                    type="number"
                    min="1"
                    max="60"
                    value={longBreakDuration}
                    onChange={(e) => onLongBreakDurationChange(Number(e.target.value))}
                />
            </div>
        </div>
    );
}

export default Settings;