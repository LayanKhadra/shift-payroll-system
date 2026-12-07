import { useEffect, useState } from "react";
import { getEmployees } from "../services/employeeService";
import { messageFrom } from "../utils/errorUtils";

// Handles employee retrieval, loading and error states
export function useEmployees() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch employees when the component mounts.
    useEffect(() => {
        let ignore = false;

        getEmployees()
            .then(data => {
                if (!ignore) {
                    setEmployees(data);
                }
            })
            .catch(error => {
                if (!ignore) {
                    setError(messageFrom(error));
                }
            })
            .finally(() => {
                if (!ignore) {
                    setLoading(false);
                }
            });

        // Ignore outdated responses after the component unmounts.
        return () => {
            ignore = true;
        };
    }, []);

    return { employees, loading, error };
}