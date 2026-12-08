import { useEffect, useState } from "react";

import {
    getAvailability,
    saveAvailability
} from "../services/availabilityService";

import { messageFrom } from "../utils/errorUtils";

// Manages availability retrieval and saving for a selected employee.
export function useAvailability(employeeId) {
    const [result, setResult] = useState(null);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);

    // Fetch availability whenever the selected employee changes.
    useEffect(() => {
        if (!employeeId) return;

        let ignore = false;

        getAvailability(employeeId)
            .then(data => {
                if (!ignore) {
                    setResult({
                        employeeId,
                        availabilities: data,
                        error: null
                    });
                }
            })
            .catch(error => {
                if (!ignore) {
                    setResult({
                        employeeId,
                        availabilities: [],
                        error: messageFrom(error)
                    });
                }
            });

        // Prevent outdated responses from another employee
        // from updating the current availability.
        return () => {
            ignore = true;
        };
    }, [employeeId]);

    // Only display results belonging to the selected employee.
    const currentResult =
        result?.employeeId === employeeId ? result : null;

    const availabilities = currentResult?.availabilities ?? [];
    const loading = Boolean(employeeId) && !currentResult;
    const error = currentResult?.error ?? null;

    const save = async (availability) => {

        // Prevent saving when the employee or availability state is invalid.
        if (!employeeId || loading || saving || error) return;

        setSaving(true);
        setMessage(null);

        try {
            const saved = await saveAvailability(
                employeeId,
                availability
            );

            // Update the local state using the saved backend response
            // without making another GET request.
            setResult(current => {
                if (current?.employeeId !== employeeId) {
                    return current;
                }

                return {
                    ...current,
                    availabilities: [
                        ...current.availabilities,
                        saved
                    ]
                };
            });

            setMessage({
                type: "success",
                text: "Availability saved."
            });

        } catch (error) {
            setMessage({
                type: "error",
                text: messageFrom(error)
            });
        } finally {
            setSaving(false);
        }
    };

    // Allow the page to clear feedback when changing employee or week
    const clearMessage = () => setMessage(null);

    return {
        availabilities,
        loading,
        saving,
        error,
        message,
        save,
        clearMessage
    };
}