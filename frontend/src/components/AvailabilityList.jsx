import {
    getWeekDays,
    formatDate,
    formatDay,
    formatTime,
    toDateString
} from "../utils/dateUtils";

function AvailabilityList({
                              availabilities,
                              loading,
                              employeeSelected,
                              weekStart
                          }) {
    if (!employeeSelected) {
        return (
            <p className="muted">
                Select an employee to view availability.
            </p>
        );
    }

    if (loading) {
        return <p role="status">Loading availability...</p>;
    }

    const days = getWeekDays(weekStart);

    return (
        <div className="table-container">
            <table className="schedule-table">
                <thead>
                <tr>
                    <th scope="col">Day</th>
                    <th scope="col">Date</th>
                    <th scope="col">Start</th>
                    <th scope="col">End</th>
                    <th scope="col">Status</th>
                </tr>
                </thead>

                <tbody>
                {days.map(day => {
                    const date = toDateString(day);

                    // Match saved availability to the calendar date.
                    const slot = availabilities.find(
                        availability => availability.date === date
                    );

                    return (
                        <tr key={date}>
                            <td>{formatDay(day)}</td>
                            <td>{formatDate(day)}</td>

                            <td>
                                {slot ? formatTime(slot.startTime) : "—"}
                            </td>

                            <td>
                                {slot ? formatTime(slot.endTime) : "—"}
                            </td>

                            <td>
                                    <span className={
                                        slot
                                            ? "status-available"
                                            : "status-unset"
                                    }>
                                        {slot ? "Available" : "Not set"}
                                    </span>
                            </td>
                        </tr>
                    );
                })}
                </tbody>
            </table>
        </div>
    );
}

export default AvailabilityList;