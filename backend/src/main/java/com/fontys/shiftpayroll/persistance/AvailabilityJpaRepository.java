package com.fontys.shiftpayroll.persistance;

import com.fontys.shiftpayroll.persistance.entities.AvailabilityEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface AvailabilityJpaRepository
        extends JpaRepository<AvailabilityEntity, UUID> {

    List<AvailabilityEntity> findByEmployee_Id(UUID employeeId);

    boolean existsByEmployee_IdAndDate(
            UUID employeeId, LocalDate date);
}
