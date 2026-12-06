package com.fontys.shiftpayroll.domain;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public class Availability {
    private final UUID id;
    private final UUID employeeId;
    private final LocalDate date;
    private final LocalTime startTime;
    private final LocalTime endTime;

    public Availability(UUID id, UUID employeeId, LocalDate date, LocalTime startTime, LocalTime endTime) {
        if (employeeId == null || date == null ||
                startTime == null || endTime == null) {
            throw new IllegalArgumentException(
                    "All availability fields are required");
        }

        if (!endTime.isAfter(startTime)) {
            throw new IllegalArgumentException(
                    "End time must be after start time");
        }

        this.id = id;
        this.employeeId = employeeId;
        this.date = date;
        this.startTime = startTime;
        this.endTime = endTime;
    }

    public Availability(UUID employeeId, LocalDate date, LocalTime startTime, LocalTime endTime) {
        this(null, employeeId, date, startTime, endTime);
    }

    public UUID getId() {
        return id;
    }

    public UUID getEmployeeId() {
        return employeeId;
    }

    public LocalDate getDate() {
        return date;
    }

    public LocalTime getStartTime() {
        return startTime;
    }

    public LocalTime getEndTime() {
        return endTime;
    }
}
