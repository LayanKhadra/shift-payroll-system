import { useState } from "react";
import { addDays, toDateString } from "../utils/dateUtils";

export default function ShiftAssignmentForm({
                                                onSave,
                                                saving,
                                                disabled,
                                                weekStart
                                            }) {
    const [date, setDate] = useState(toDateString(weekStart));
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");

    const minDate = toDateString(weekStart);
    const maxDate = toDateString(addDays(weekStart, 6));

    const invalidTime =
        startTime && endTime && endTime <= startTime;

    const valid =
        date &&
        date >= minDate &&
        date <= maxDate &&
        startTime &&
        endTime &&
        !invalidTime;

    function handleSubmit(event) {
        event.preventDefault();

        if (!valid || disabled || saving) return;

        onSave({
            startTime: `${date}T${startTime}:00`,
            endTime: `${date}T${endTime}:00`
        });
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Shift date
                <input
                    type="date"
                    value={date}
                    min={minDate}
                    max={maxDate}
                    onChange={event => setDate(event.target.value)}
                    disabled={disabled || saving}
                    required
                />
            </label>

            <label>
                Start time
                <input
                    type="time"
                    value={startTime}
                    onChange={event =>
                        setStartTime(event.target.value)
                    }
                    disabled={disabled || saving}
                    required
                />
            </label>

            <label>
                End time
                <input
                    type="time"
                    value={endTime}
                    onChange={event =>
                        setEndTime(event.target.value)
                    }
                    disabled={disabled || saving}
                    required
                />
            </label>

            {invalidTime && (
                <p className="field-error" role="alert">
                    End time must be after start time.
                </p>
            )}

            <button
                type="submit"
                className="full-width"
                disabled={!valid || disabled || saving}
            >
                {saving ? "Assigning..." : "Assign shift"}
            </button>
        </form>
    );
}