package com.fontys.shiftpayroll.domain;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

class AvailabilityTest {

    private final UUID employeeId = UUID.randomUUID();

    private final LocalDate date =
            LocalDate.of(2026, 12, 7);

    @Test
    void constructor_throwsException_whenEndTimeBeforeStartTime() {
        // Arrange
        LocalTime startTime = LocalTime.of(17, 0);
        LocalTime endTime = LocalTime.of(9, 0);

        // Act & Assert
        assertThrows(IllegalArgumentException.class, () ->
                new Availability(
                        employeeId, date, startTime, endTime));
    }

    @Test
    void constructor_throwsException_whenStartEqualsEnd() {
        // Arrange
        LocalTime startTime = LocalTime.of(9, 0);
        LocalTime endTime = LocalTime.of(9, 0);

        // Act & Assert
        assertThrows(IllegalArgumentException.class, () ->
                new Availability(
                        employeeId, date, startTime, endTime));
    }

    @Test
    void constructor_acceptsAvailability_whenEndIsOneMinuteAfterStart() {
        // Arrange
        LocalTime startTime = LocalTime.of(9, 0);
        LocalTime endTime = LocalTime.of(9, 1);

        // Act
        Availability availability = new Availability(
                employeeId, date, startTime, endTime);

        // Assert
        assertEquals(startTime, availability.getStartTime());
        assertEquals(endTime, availability.getEndTime());
    }

    @Test
    void constructor_throwsException_whenDateIsNull() {
        // Arrange
        LocalDate invalidDate = null;
        LocalTime startTime = LocalTime.of(9, 0);
        LocalTime endTime = LocalTime.of(17, 0);

        // Act & Assert
        assertThrows(IllegalArgumentException.class, () ->
                new Availability(
                        employeeId, invalidDate, startTime, endTime));
    }
}
