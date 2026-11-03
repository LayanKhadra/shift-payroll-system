import { dayIndex, dayLabel, formatTime } from "../format";

function AvailabilityList({ availabilities, loading, employeeSelected }) {
    const sorted = [...availabilities].sort(
        (a, b) =>
            dayIndex(a.day) - dayIndex(b.day) ||
            formatTime(a.startTime).localeCompare(formatTime(b.startTime))
    );

    return (
        <section>
            <h2>Saved availability</h2>
            {!employeeSelected && <p>Select an employee to see their availability.</p>}
            {employeeSelected && loading && <p>Loading...</p>}
            {employeeSelected && !loading && sorted.length === 0 && (
                <p>No availability saved yet.</p>
            )}
            {employeeSelected && !loading && sorted.length > 0 && (
                <ul>
                    {sorted.map((slot) => (
                        <li key={slot.id}>
                            {dayLabel(slot.day)} {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default AvailabilityList;