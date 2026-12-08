export function toDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export function addDays(date, amount) {
    const result = new Date(date);
    result.setDate(result.getDate() + amount);
    return result;
}

export function getWeekStart(date = new Date()) {
    const result = new Date(date);
    const difference = (result.getDay() + 6) % 7;

    result.setDate(result.getDate() - difference);
    result.setHours(0, 0, 0, 0);

    return result;
}

export function getWeekDays(weekStart) {
    return Array.from(
        { length: 7 },
        (_, index) => addDays(weekStart, index)
    );
}

export function formatDate(date) {
    return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

export function formatDay(date) {
    return date.toLocaleDateString("en-GB", {
        weekday: "long"
    });
}

export function formatTime(time) {
    return time.slice(0, 5);
}