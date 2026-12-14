package com.fontys.shiftpayroll.service;

import com.fontys.shiftpayroll.domain.Availability;
import com.fontys.shiftpayroll.domain.Employee;
import com.fontys.shiftpayroll.domain.Shift;
import com.fontys.shiftpayroll.interfaces.repoInterfaces.IAvailabilityRepo;
import com.fontys.shiftpayroll.interfaces.repoInterfaces.IEmployeeRepo;
import com.fontys.shiftpayroll.interfaces.repoInterfaces.IShiftRepo;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ShiftServiceTest {

    @Mock
    private IShiftRepo shiftRepo;

    @Mock
    private IEmployeeRepo employeeRepo;

    @Mock
    private IAvailabilityRepo availabilityRepo;

    @Mock
    private Employee employee;

    @InjectMocks
    private ShiftService shiftService;

    private UUID employeeId;
    private LocalDate date;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private Availability availability;

    @BeforeEach
    void setUp() {
        employeeId = UUID.randomUUID();
        date = LocalDate.of(2026, 12, 14);

        startTime = date.atTime(10, 0);
        endTime = date.atTime(15, 0);

        availability = new Availability(
                employeeId,
                date,
                LocalTime.of(9, 0),
                LocalTime.of(17, 0)
        );
    }

    @Test
    void shouldAssignShiftWhenEmployeeIsAvailable() {
        // Arrange
        when(employeeRepo.findById(employeeId))
                .thenReturn(Optional.of(employee));

        when(availabilityRepo.findByEmployeeId(employeeId))
                .thenReturn(List.of(availability));

        when(shiftRepo.existsOverlappingShift(
                employeeId, startTime, endTime))
                .thenReturn(false);

        Shift savedShift = new Shift(
                UUID.randomUUID(),
                employeeId,
                startTime,
                endTime
        );

        when(shiftRepo.save(any(Shift.class)))
                .thenReturn(savedShift);

        // Act
        Shift result = shiftService.assignShift(
                employeeId, startTime, endTime
        );

        // Assert
        assertEquals(savedShift.getId(), result.getId());
        assertEquals(employeeId, result.getEmployeeId());
        assertEquals(startTime, result.getStartTime());
        assertEquals(endTime, result.getEndTime());

        verify(shiftRepo).save(argThat(shift ->
                employeeId.equals(shift.getEmployeeId())
                        && startTime.equals(shift.getStartTime())
                        && endTime.equals(shift.getEndTime())
        ));
    }

    @Test
    void shouldRejectShiftWhenEmployeeDoesNotExist() {
        // Arrange
        when(employeeRepo.findById(employeeId))
                .thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(NoSuchElementException.class,
                () -> shiftService.assignShift(
                        employeeId, startTime, endTime));

        verifyNoInteractions(availabilityRepo, shiftRepo);
    }

    @Test
    void shouldRejectShiftWhenEmployeeHasNoAvailability() {
        // Arrange
        when(employeeRepo.findById(employeeId))
                .thenReturn(Optional.of(employee));

        when(availabilityRepo.findByEmployeeId(employeeId))
                .thenReturn(List.of());

        // Act & Assert
        assertThrows(IllegalArgumentException.class,
                () -> shiftService.assignShift(
                        employeeId, startTime, endTime));

        verifyNoInteractions(shiftRepo);
    }

    @Test
    void shouldRejectShiftStartingBeforeAvailability() {
        // Arrange
        when(employeeRepo.findById(employeeId))
                .thenReturn(Optional.of(employee));

        when(availabilityRepo.findByEmployeeId(employeeId))
                .thenReturn(List.of(availability));

        LocalDateTime earlyStart = date.atTime(8, 59);

        // Act & Assert
        assertThrows(IllegalArgumentException.class,
                () -> shiftService.assignShift(
                        employeeId, earlyStart, endTime));

        verifyNoInteractions(shiftRepo);
    }

    @Test
    void shouldRejectShiftEndingAfterAvailability() {
        // Arrange
        when(employeeRepo.findById(employeeId))
                .thenReturn(Optional.of(employee));

        when(availabilityRepo.findByEmployeeId(employeeId))
                .thenReturn(List.of(availability));

        LocalDateTime lateEnd = date.atTime(17, 1);

        // Act & Assert
        assertThrows(IllegalArgumentException.class,
                () -> shiftService.assignShift(
                        employeeId, startTime, lateEnd));

        verifyNoInteractions(shiftRepo);
    }

    @Test
    void shouldRejectShiftOnDifferentDate() {
        // Arrange
        when(employeeRepo.findById(employeeId))
                .thenReturn(Optional.of(employee));

        when(availabilityRepo.findByEmployeeId(employeeId))
                .thenReturn(List.of(availability));

        // Act & Assert
        assertThrows(IllegalArgumentException.class,
                () -> shiftService.assignShift(
                        employeeId,
                        startTime.plusDays(1),
                        endTime.plusDays(1)));

        verifyNoInteractions(shiftRepo);
    }

    @Test
    void shouldAcceptExactAvailabilityBoundaries() {
        // Arrange
        LocalDateTime exactStart = date.atTime(9, 0);
        LocalDateTime exactEnd = date.atTime(17, 0);

        when(employeeRepo.findById(employeeId))
                .thenReturn(Optional.of(employee));

        when(availabilityRepo.findByEmployeeId(employeeId))
                .thenReturn(List.of(availability));

        when(shiftRepo.existsOverlappingShift(
                employeeId, exactStart, exactEnd))
                .thenReturn(false);

        when(shiftRepo.save(any(Shift.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Shift result = shiftService.assignShift(
                employeeId, exactStart, exactEnd
        );

        // Assert
        assertEquals(exactStart, result.getStartTime());
        assertEquals(exactEnd, result.getEndTime());

        verify(shiftRepo).save(any(Shift.class));
    }

    @Test
    void shouldRejectOverlappingShift() {
        // Arrange
        when(employeeRepo.findById(employeeId))
                .thenReturn(Optional.of(employee));

        when(availabilityRepo.findByEmployeeId(employeeId))
                .thenReturn(List.of(availability));

        when(shiftRepo.existsOverlappingShift(
                employeeId, startTime, endTime))
                .thenReturn(true);

        // Act & Assert
        assertThrows(IllegalArgumentException.class,
                () -> shiftService.assignShift(
                        employeeId, startTime, endTime));

        verify(shiftRepo, never()).save(any(Shift.class));
    }

    @Test
    void shouldRejectInvalidShiftBeforeAccessingRepositories() {
        // Act & Assert
        assertThrows(IllegalArgumentException.class,
                () -> shiftService.assignShift(
                        employeeId, endTime, startTime));

        verifyNoInteractions(
                employeeRepo, availabilityRepo, shiftRepo);
    }

    @Test
    void shouldRetrieveEmployeeShifts() {
        // Arrange
        Shift shift = new Shift(
                employeeId, startTime, endTime
        );

        when(employeeRepo.findById(employeeId))
                .thenReturn(Optional.of(employee));

        when(shiftRepo.findByEmployeeId(employeeId))
                .thenReturn(List.of(shift));

        // Act
        List<Shift> result =
                shiftService.getShiftsForEmployee(employeeId);

        // Assert
        assertEquals(1, result.size());
        assertEquals(shift, result.getFirst());

        verify(shiftRepo).findByEmployeeId(employeeId);
    }

    @Test
    void shouldReturnEmptyListWhenEmployeeHasNoShifts() {
        // Arrange
        when(employeeRepo.findById(employeeId))
                .thenReturn(Optional.of(employee));

        when(shiftRepo.findByEmployeeId(employeeId))
                .thenReturn(List.of());

        // Act
        List<Shift> result =
                shiftService.getShiftsForEmployee(employeeId);

        // Assert
        assertTrue(result.isEmpty());
    }

    @Test
    void shouldRejectRetrievalForNonexistentEmployee() {
        // Arrange
        when(employeeRepo.findById(employeeId))
                .thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(NoSuchElementException.class,
                () -> shiftService.getShiftsForEmployee(employeeId));

        verifyNoInteractions(shiftRepo);
    }
}
