import { useState } from "react";
import { addDays, toDateString } from "../utils/dateUtils";

function AvailabilityForm({
                              onSave,
                              saving,
                              disabled,
                              weekStart
                          }) {
    const [date, setDate] = useState(toDateString(weekStart));
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");

    const firstDate = toDateString(weekStart);
    const lastDate = toDateString(addDays(weekStart, 6));

    // Validate the selected date and time range before submission.
    const dateValid = date >= firstDate && date <= lastDate;

    const timeRangeInvalid =
        startTime !== "" &&
        endTime !== "" &&
        endTime <= startTime;

    const canSave =
        !disabled &&
        !saving &&
        dateValid &&
        startTime !== "" &&
        endTime !== "" &&
        !timeRangeInvalid;

    const handleSubmit = event => {
        event.preventDefault();

        if (!canSave) return;

        onSave({ date, startTime, endTime });
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Date
                <input
                    type="date"
                    value={date}
                    min={firstDate}
                    max={lastDate}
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
                    onChange={event => setStartTime(event.target.value)}
                    disabled={disabled || saving}
                    required
                />
            </label>

            <label>
                End time
                <input
                    type="time"
                    value={endTime}
                    onChange={event => setEndTime(event.target.value)}
                    disabled={disabled || saving}
                    required
                />
            </label>

            {timeRangeInvalid && (
                <p className="field-error" role="alert">
                    End time must be after start time.
                </p>
            )}

            <button
                type="submit"
                className="full-width"
                disabled={!canSave}
            >
                {saving ? "Saving..." : "Save availability"}
            </button>
        </form>
    );
}

export default AvailabilityForm;