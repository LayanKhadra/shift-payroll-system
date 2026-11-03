import { useState } from "react";
import { DAYS } from "../format";

function AvailabilityForm({ onSave, saving, disabled }) {
    const [day, setDay] = useState("MONDAY");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");

    const timeRangeInvalid =
        startTime !== "" && endTime !== "" && endTime <= startTime;
    const canSave =
        !disabled && !saving && startTime !== "" && endTime !== "" && !timeRangeInvalid;

    const handleSubmit = (event) => {
        event.preventDefault();
        onSave({ day, startTime, endTime });
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Day of week
                <select value={day} onChange={(event) => setDay(event.target.value)}>
                    {DAYS.map((d) => (
                        <option key={d.value} value={d.value}>
                            {d.label}
                        </option>
                    ))}
                </select>
            </label>

            <label>
                Start time
                <input
                    type="time"
                    value={startTime}
                    onChange={(event) => setStartTime(event.target.value)}
                />
            </label>

            <label>
                End time
                <input
                    type="time"
                    value={endTime}
                    onChange={(event) => setEndTime(event.target.value)}
                />
            </label>

            {timeRangeInvalid && (
                <p className="field-error">⚠ End time must be after start time.</p>
            )}

            <button type="submit" disabled={!canSave}>
                {saving ? "Saving..." : "Save availability"}
            </button>
        </form>
    );
}

export default AvailabilityForm;