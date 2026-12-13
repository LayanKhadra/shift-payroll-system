package com.fontys.shiftpayroll.interfaces.repoInterfaces;

import com.fontys.shiftpayroll.domain.Shift;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface IShiftRepo {

    Shift save(Shift shift);

    List<Shift> findByEmployeeId(UUID employeeId);

    boolean existsOverlappingShift(
            UUID employeeId,
            LocalDateTime startTime,
            LocalDateTime endTime
    );
}
