function StatusMessage({ message }) {
    if (!message) return null;

    const isError = message.type === "error";

    return (
        <p
            className={`message ${message.type}`}
            role={isError ? "alert" : "status"}
        >
            {isError ? "⚠ " : "✓ "}
            {message.text}
        </p>
    );
}

export default StatusMessage;