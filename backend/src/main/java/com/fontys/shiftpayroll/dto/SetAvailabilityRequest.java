package com.fontys.shiftpayroll.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public record SetAvailabilityRequest(
        LocalDate date,
        LocalTime startTime,
        LocalTime endTime
) {
    public SetAvailabilityRequest {
        if (date == null || startTime == null || endTime == null) {
            throw new IllegalArgumentException(
                    "date, startTime and endTime are required");
        }
    }
}