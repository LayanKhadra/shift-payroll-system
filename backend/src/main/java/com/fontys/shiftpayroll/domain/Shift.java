package com.fontys.shiftpayroll.domain;

import java.time.LocalDateTime;
import java.util.UUID;

public class Shift {

    private final UUID id;
    private final UUID employeeId;
    private final LocalDateTime startTime;
    private final LocalDateTime endTime;

    public Shift(UUID id, UUID employeeId,
                 LocalDateTime startTime, LocalDateTime endTime) {

        if (employeeId == null || startTime == null || endTime == null) {
            throw new IllegalArgumentException(
                    "Employee, start time and end time are required");
        }

        if (!endTime.isAfter(startTime)) {
            throw new IllegalArgumentException(
                    "End time must be after start time");
        }

        if (!startTime.toLocalDate().equals(endTime.toLocalDate())) {
            throw new IllegalArgumentException(
                    "Overnight shifts are not supported");
        }

        this.id = id;
        this.employeeId = employeeId;
        this.startTime = startTime;
        this.endTime = endTime;
    }

    public Shift(UUID employeeId,
                 LocalDateTime startTime, LocalDateTime endTime) {
        this(null, employeeId, startTime, endTime);
    }

    public UUID getId() {
        return id;
    }

    public UUID getEmployeeId() {
        return employeeId;
    }

    public LocalDateTime getStartTime() {
        return startTime;
    }

    public LocalDateTime getEndTime() {
        return endTime;
    }
}
