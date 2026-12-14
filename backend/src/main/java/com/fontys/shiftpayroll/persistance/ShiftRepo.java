package com.fontys.shiftpayroll.persistance;

import com.fontys.shiftpayroll.domain.Shift;
import com.fontys.shiftpayroll.interfaces.repoInterfaces.IShiftRepo;
import com.fontys.shiftpayroll.persistance.entities.EmployeeEntity;
import com.fontys.shiftpayroll.persistance.entities.ShiftEntity;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.UUID;

@Repository
public class ShiftRepo implements IShiftRepo {

    private final ShiftJpaRepository shiftJpaRepository;
    private final EmployeeJpaRepository employeeJpaRepository;

    public ShiftRepo(ShiftJpaRepository shiftJpaRepository,
                     EmployeeJpaRepository employeeJpaRepository) {

        this.shiftJpaRepository = shiftJpaRepository;
        this.employeeJpaRepository = employeeJpaRepository;
    }

    // Save a newly assigned shift.
    @Override
    public Shift save(Shift shift) {

        if (shift.getId() != null) {
            throw new UnsupportedOperationException(
                    "Updating shifts is not supported yet");
        }

        EmployeeEntity employee = employeeJpaRepository
                .findById(shift.getEmployeeId())
                .orElseThrow(() -> new NoSuchElementException(
                        "Employee not found: " + shift.getEmployeeId()));

        ShiftEntity entity = new ShiftEntity(
                employee,
                shift.getStartTime(),
                shift.getEndTime()
        );

        return toDomain(shiftJpaRepository.save(entity));
    }

    // Retrieve all assigned shifts for an employee.
    @Override
    public List<Shift> findByEmployeeId(UUID employeeId) {

        return shiftJpaRepository
                .findByEmployee_IdOrderByStartTimeAsc(employeeId)
                .stream()
                .map(ShiftRepo::toDomain)
                .toList();
    }

    // Check whether the requested shift overlaps an existing shift.
    @Override
    public boolean existsOverlappingShift(
            UUID employeeId,
            LocalDateTime startTime,
            LocalDateTime endTime) {

        return shiftJpaRepository
                .existsByEmployee_IdAndStartTimeLessThanAndEndTimeGreaterThan(
                        employeeId,
                        endTime,
                        startTime
                );
    }

    // Convert a persistence entity into a domain object.
    private static Shift toDomain(ShiftEntity entity) {

        return new Shift(
                entity.getId(),
                entity.getEmployee().getId(),
                entity.getStartTime(),
                entity.getEndTime()
        );
    }
}
