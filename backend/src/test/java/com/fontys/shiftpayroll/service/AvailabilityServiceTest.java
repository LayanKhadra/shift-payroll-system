package com.fontys.shiftpayroll.service;

import com.fontys.shiftpayroll.domain.Availability;
import com.fontys.shiftpayroll.domain.Employee;
import com.fontys.shiftpayroll.domain.DuplicateAvailabilityException;
import com.fontys.shiftpayroll.interfaces.repoInterfaces.IAvailabilityRepo;
import com.fontys.shiftpayroll.interfaces.repoInterfaces.IEmployeeRepo;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class AvailabilityServiceTest {

    private IAvailabilityRepo availabilityRepo;
    private IEmployeeRepo employeeRepo;
    private AvailabilityService availabilityService;

    private static final LocalDate DATE =
            LocalDate.of(2026, 12, 7);

    @BeforeEach
    void setUp() {
        availabilityRepo = mock(IAvailabilityRepo.class);
        employeeRepo = mock(IEmployeeRepo.class);

        availabilityService = new AvailabilityService(
                availabilityRepo, employeeRepo);
    }

    @Test
    void setAvailability_savesSuccessfully_whenAvailabilityIsValid() {
        // Arrange
        UUID employeeId = UUID.randomUUID();
        Availability availability =
                createAvailability(employeeId, DATE);

        givenEmployeeExists(employeeId);

        when(availabilityRepo.existsByEmployeeIdAndDate(
                employeeId, DATE)).thenReturn(false);

        when(availabilityRepo.save(any(Availability.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Availability result =
                availabilityService.setAvailability(availability);

        // Assert
        assertEquals(DATE, result.getDate());
        assertEquals(LocalTime.of(9, 0), result.getStartTime());
        assertEquals(LocalTime.of(17, 0), result.getEndTime());

        verify(availabilityRepo).save(availability);
    }

    @Test
    void setAvailability_throwsException_whenEmployeeNotFound() {
        // Arrange
        UUID employeeId = UUID.randomUUID();
        Availability availability =
                createAvailability(employeeId, DATE);

        when(employeeRepo.findById(employeeId))
                .thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(NoSuchElementException.class, () ->
                availabilityService.setAvailability(availability));

        verifyNoInteractions(availabilityRepo);
    }

    @Test
    void setAvailability_throwsException_whenAvailabilityAlreadyExists() {
        // Arrange
        UUID employeeId = UUID.randomUUID();
        Availability availability =
                createAvailability(employeeId, DATE);

        givenEmployeeExists(employeeId);

        when(availabilityRepo.existsByEmployeeIdAndDate(
                employeeId, DATE)).thenReturn(true);

        // Act & Assert
        assertThrows(DuplicateAvailabilityException.class, () ->
                availabilityService.setAvailability(availability));

        verify(availabilityRepo, never())
                .save(any(Availability.class));
    }

    @Test
    void getAvailabilityForEmployee_returnsEmployeeAvailability() {
        // Arrange
        UUID employeeId = UUID.randomUUID();

        Availability monday =
                createAvailability(employeeId, DATE);

        Availability tuesday =
                createAvailability(employeeId, DATE.plusDays(1));

        when(availabilityRepo.findByEmployeeId(employeeId))
                .thenReturn(List.of(monday, tuesday));

        // Act
        List<Availability> result =
                availabilityService.getAvailabilityForEmployee(employeeId);

        // Assert
        assertEquals(2, result.size());
        assertEquals(DATE, result.get(0).getDate());
        assertEquals(DATE.plusDays(1), result.get(1).getDate());

        verify(availabilityRepo).findByEmployeeId(employeeId);
    }

    private void givenEmployeeExists(UUID employeeId) {
        when(employeeRepo.findById(employeeId)).thenReturn(
                Optional.of(new Employee(
                        employeeId,
                        "Sarah Okonkwo",
                        new BigDecimal("18.50"))));
    }

    private Availability createAvailability(
            UUID employeeId, LocalDate date) {

        return new Availability(
                employeeId,
                date,
                LocalTime.of(9, 0),
                LocalTime.of(17, 0));
    }
}
