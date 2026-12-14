import { useEffect, useState } from "react";
import { getShifts, assignShift } from "../services/shiftService";
import { messageFrom } from "../utils/errorUtils";

export function useShifts(employeeId) {
    const [result, setResult] = useState(null);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        if (!employeeId) return;

        let ignore = false;

        getShifts(employeeId)
            .then(data => {
                if (!ignore) {
                    setResult({
                        employeeId,
                        shifts: data,
                        error: null
                    });
                }
            })
            .catch(error => {
                if (!ignore) {
                    setResult({
                        employeeId,
                        shifts: [],
                        error: messageFrom(error)
                    });
                }
            });

        return () => {
            ignore = true;
        };
    }, [employeeId]);

    const currentResult =
        result?.employeeId === employeeId ? result : null;

    const shifts = currentResult?.shifts ?? [];
    const loading = Boolean(employeeId) && !currentResult;
    const error = currentResult?.error ?? null;

    const save = async (shift) => {
        if (!employeeId || loading || saving || error) return;

        setSaving(true);
        setMessage(null);

        try {
            const saved = await assignShift({
                ...shift,
                employeeId
            });

            setResult(current => {
                if (current?.employeeId !== employeeId) {
                    return current;
                }

                return {
                    ...current,
                    shifts: [...current.shifts, saved]
                };
            });

            setMessage({
                type: "success",
                text: "Shift assigned successfully."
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

    const clearMessage = () => setMessage(null);

    return {
        shifts,
        loading,
        saving,
        error,
        message,
        save,
        clearMessage
    };
}