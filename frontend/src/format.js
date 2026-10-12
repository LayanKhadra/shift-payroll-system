export const DAYS = [
    { value: "MONDAY", label: "Monday" },
    { value: "TUESDAY", label: "Tuesday" },
    { value: "WEDNESDAY", label: "Wednesday" },
    { value: "THURSDAY", label: "Thursday" },
    { value: "FRIDAY", label: "Friday" },
    { value: "SATURDAY", label: "Saturday" },
    { value: "SUNDAY", label: "Sunday" },
];

export const dayLabel = (value) =>
    DAYS.find((day) => day.value === value)?.label ?? value;

export const dayIndex = (value) =>
    DAYS.findIndex((day) => day.value === value);

export const formatTime = (time) => time.slice(0, 5);