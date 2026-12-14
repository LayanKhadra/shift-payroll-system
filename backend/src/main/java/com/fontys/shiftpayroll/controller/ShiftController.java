package com.fontys.shiftpayroll.controller;

import com.fontys.shiftpayroll.domain.Shift;
import com.fontys.shiftpayroll.dto.AssignShiftRequest;
import com.fontys.shiftpayroll.dto.ShiftResponse;
import com.fontys.shiftpayroll.interfaces.serviceInterfaces.IShiftService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
public class ShiftController {

    private final IShiftService shiftService;

    public ShiftController(IShiftService shiftService) {
        this.shiftService = shiftService;
    }

    @PostMapping("/shifts")
    public ResponseEntity<ShiftResponse> assignShift(
            @RequestBody AssignShiftRequest request
    ) {
        Shift shift = shiftService.assignShift(
                request.employeeId(),
                request.startTime(),
                request.endTime()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ShiftResponse.from(shift));
    }

    @GetMapping("/employees/{employeeId}/shifts")
    public List<ShiftResponse> getEmployeeShifts(
            @PathVariable UUID employeeId
    ) {
        return shiftService.getShiftsForEmployee(employeeId)
                .stream()
                .map(ShiftResponse::from)
                .toList();
    }
}