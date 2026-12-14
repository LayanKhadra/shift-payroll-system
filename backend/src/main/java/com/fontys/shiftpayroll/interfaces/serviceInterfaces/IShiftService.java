package com.fontys.shiftpayroll.interfaces.serviceInterfaces;

import com.fontys.shiftpayroll.domain.Shift;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface IShiftService {

    Shift assignShift(
            UUID employeeId,
            LocalDateTime startTime,
            LocalDateTime endTime
    );

    List<Shift> getShiftsForEmployee(UUID employeeId);
}