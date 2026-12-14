package com.fontys.shiftpayroll.dto;

import com.fontys.shiftpayroll.domain.Shift;

import java.time.LocalDateTime;
import java.util.UUID;

public record ShiftResponse(
        UUID id,
        UUID employeeId,
        LocalDateTime startTime,
        LocalDateTime endTime
) {
    public static ShiftResponse from(Shift shift) {
        return new ShiftResponse(
                shift.getId(),
                shift.getEmployeeId(),
                shift.getStartTime(),
                shift.getEndTime()
        );
    }
}