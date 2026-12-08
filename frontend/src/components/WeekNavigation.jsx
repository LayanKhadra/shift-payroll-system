import { addDays, formatDate } from "../utils/dateUtils";

// Reusable navigation for weekly scheduling pages.
function WeekNavigation({
                            weekStart,
                            onPrevious,
                            onNext,
                            onReset,
                            disabled = false
                        }) {
    return (
        <div className="week-toolbar">
            <p className="week-range">
                {formatDate(weekStart)}
                {" – "}
                {formatDate(addDays(weekStart, 6))}
            </p>

            <div className="week-actions">
                <button
                    type="button"
                    className="secondary"
                    onClick={onPrevious}
                    disabled={disabled}
                >
                    Previous
                </button>

                <button
                    type="button"
                    className="secondary"
                    onClick={onReset}
                    disabled={disabled}
                >
                    This week
                </button>

                <button
                    type="button"
                    className="secondary"
                    onClick={onNext}
                    disabled={disabled}
                >
                    Next
                </button>
            </div>
        </div>
    );
}

export default WeekNavigation;