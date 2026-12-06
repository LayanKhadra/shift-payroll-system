package com.fontys.shiftpayroll.dto;

import com.fontys.shiftpayroll.domain.Availability;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record AvailabilityResponse(
        UUID id,
        UUID employeeId,
        LocalDate date,
        LocalTime startTime,
        LocalTime endTime
) {
    public static AvailabilityResponse from(Availability availability) {
        return new AvailabilityResponse(
                availability.getId(),
                availability.getEmployeeId(),
                availability.getDate(),
                availability.getStartTime(),
                availability.getEndTime()
        );
    }
}
