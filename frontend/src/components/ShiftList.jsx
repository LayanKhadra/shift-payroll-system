import {
    addDays,
    toDateString,
    formatDate,
    formatTime
} from "../utils/dateUtils";

export default function ShiftList({
                                      shifts,
                                      loading,
                                      employeeSelected,
                                      weekStart
                                  }) {
    if (!employeeSelected) {
        return (
            <p className="muted">
                Select an employee to view assigned shifts.
            </p>
        );
    }

    if (loading) {
        return <p role="status">Loading shifts...</p>;
    }

    const weekStartDate = toDateString(weekStart);
    const weekEndDate = toDateString(addDays(weekStart, 6));

    const weeklyShifts = shifts
        .filter(shift => {
            const date = shift.startTime.split("T")[0];

            return date >= weekStartDate &&
                date <= weekEndDate;
        })
        .sort((a, b) =>
            a.startTime.localeCompare(b.startTime)
        );

    if (weeklyShifts.length === 0) {
        return (
            <p className="muted">
                No shifts assigned for this week.
            </p>
        );
    }

    return (
        <table>
            <thead>
            <tr>
                <th>Date</th>
                <th>Start</th>
                <th>End</th>
            </tr>
            </thead>

            <tbody>
            {weeklyShifts.map(shift => (
                <tr key={shift.id}>
                    <td>
                        {formatDate(new Date(shift.startTime))}
                    </td>

                    <td>
                        {formatTime(
                            shift.startTime.split("T")[1]
                        )}
                    </td>

                    <td>
                        {formatTime(
                            shift.endTime.split("T")[1]
                        )}
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}