package com.fontys.shiftpayroll.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public record AssignShiftRequest(
        UUID employeeId,
        LocalDateTime startTime,
        LocalDateTime endTime
) {
    public AssignShiftRequest {
        if (employeeId == null || startTime == null || endTime == null) {
            throw new IllegalArgumentException(
                    "Employee, start time and end time are required"
            );
        }
    }
}