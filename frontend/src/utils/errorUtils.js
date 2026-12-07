export function messageFrom(error) {
    if (error.response?.data?.error) {
        return error.response.data.error;
    }

    if (error.request && !error.response) {
        return "Cannot reach the server. Please try again.";
    }

    return "Something went wrong. Please try again.";
}