package com.fontys.shiftpayroll.domain;

import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

class ShiftTest {

    private final UUID employeeId = UUID.randomUUID();

    private final LocalDateTime startTime =
            LocalDateTime.of(2026, 12, 14, 9, 0);

    private final LocalDateTime endTime =
            LocalDateTime.of(2026, 12, 14, 17, 0);

    @Test
    void shouldCreateShiftWhenTimesAreValid() {
        // Arrange & Act
        Shift shift = new Shift(employeeId, startTime, endTime);

        // Assert
        assertEquals(employeeId, shift.getEmployeeId());
        assertEquals(startTime, shift.getStartTime());
        assertEquals(endTime, shift.getEndTime());
    }

    @Test
    void shouldRejectShiftWhenEndTimeIsBeforeStartTime() {
        assertThrows(IllegalArgumentException.class,
                () -> new Shift(employeeId, endTime, startTime));
    }

    @Test
    void shouldRejectShiftWhenStartAndEndTimesAreEqual() {
        assertThrows(IllegalArgumentException.class,
                () -> new Shift(employeeId, startTime, startTime));
    }

    @Test
    void shouldRejectShiftWhenEmployeeIdIsNull() {
        assertThrows(IllegalArgumentException.class,
                () -> new Shift(null, startTime, endTime));
    }

    @Test
    void shouldRejectShiftWhenStartTimeIsNull() {
        assertThrows(IllegalArgumentException.class,
                () -> new Shift(employeeId, null, endTime));
    }

    @Test
    void shouldRejectShiftWhenEndTimeIsNull() {
        assertThrows(IllegalArgumentException.class,
                () -> new Shift(employeeId, startTime, null));
    }

    @Test
    void shouldRejectOvernightShift() {
        LocalDateTime nextDay = endTime.plusDays(1);

        assertThrows(IllegalArgumentException.class,
                () -> new Shift(employeeId, startTime, nextDay));
    }

    @Test
    void shouldAcceptShiftWithOneMinuteDuration() {
        LocalDateTime shortEndTime = startTime.plusMinutes(1);

        Shift shift = new Shift(employeeId, startTime, shortEndTime);

        assertEquals(shortEndTime, shift.getEndTime());
    }
}