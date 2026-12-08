import { useState } from "react";
import { addDays, getWeekStart } from "../utils/dateUtils";

// Manages weekly navigation across scheduling pages.
export function useWeek() {

    // Initialize the selected week with the current Monday.
    const [weekStart, setWeekStart] = useState(
        () => getWeekStart()
    );

    const previousWeek = () => {
        setWeekStart(current => addDays(current, -7));
    };

    const nextWeek = () => {
        setWeekStart(current => addDays(current, 7));
    };

    // Return to the current calendar week.
    const resetWeek = () => {
        setWeekStart(getWeekStart());
    };

    return {
        weekStart,
        previousWeek,
        nextWeek,
        resetWeek
    };
}