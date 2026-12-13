package com.fontys.shiftpayroll.service;

import com.fontys.shiftpayroll.domain.Shift;
import com.fontys.shiftpayroll.interfaces.repoInterfaces.IShiftRepo;
import com.fontys.shiftpayroll.interfaces.repoInterfaces.IEmployeeRepo;
import com.fontys.shiftpayroll.interfaces.repoInterfaces.IAvailabilityRepo;
import com.fontys.shiftpayroll.interfaces.serviceInterfaces.IShiftService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.UUID;

@Service
public class ShiftService implements IShiftService {

    private final IShiftRepo shiftRepo;
    private final IEmployeeRepo employeeRepo;
    private final IAvailabilityRepo availabilityRepo;

    public ShiftService(
            IShiftRepo shiftRepo,
            IEmployeeRepo employeeRepo,
            IAvailabilityRepo availabilityRepo
    ) {
        this.shiftRepo = shiftRepo;
        this.employeeRepo = employeeRepo;
        this.availabilityRepo = availabilityRepo;
    }

    @Override
    @Transactional
    public Shift assignShift(
            UUID employeeId,
            LocalDateTime startTime,
            LocalDateTime endTime
    ) {
        Shift shift = new Shift(employeeId, startTime, endTime);

        employeeRepo.findById(employeeId)
                .orElseThrow(() -> new NoSuchElementException(
                        "Employee not found: " + employeeId));

        boolean isAvailable = availabilityRepo
                .findByEmployeeId(employeeId)
                .stream()
                .anyMatch(availability ->
                        availability.getDate().equals(startTime.toLocalDate())
                                && !startTime.toLocalTime()
                                .isBefore(availability.getStartTime())
                                && !endTime.toLocalTime()
                                .isAfter(availability.getEndTime())
                );

        if (!isAvailable) {
            throw new IllegalArgumentException(
                    "Employee is not available during the requested shift"
            );
        }

        if (shiftRepo.existsOverlappingShift(
                employeeId, startTime, endTime
        )) {
            throw new IllegalArgumentException(
                    "Employee already has an overlapping shift"
            );
        }

        return shiftRepo.save(shift);
    }

    @Override
    public List<Shift> getShiftsForEmployee(UUID employeeId) {

        employeeRepo.findById(employeeId)
                .orElseThrow(() -> new NoSuchElementException(
                        "Employee not found: " + employeeId));

        return shiftRepo.findByEmployeeId(employeeId);
    }
}
