package com.fontys.shiftpayroll.persistance;

import com.fontys.shiftpayroll.persistance.entities.ShiftEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface ShiftJpaRepository
        extends JpaRepository<ShiftEntity, UUID> {

    List<ShiftEntity> findByEmployee_IdOrderByStartTimeAsc(
            UUID employeeId
    );

    boolean existsByEmployee_IdAndStartTimeLessThanAndEndTimeGreaterThan(
            UUID employeeId,
            LocalDateTime endTime,
            LocalDateTime startTime
    );
}