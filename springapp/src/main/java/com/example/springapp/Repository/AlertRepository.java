package com.example.springapp.Repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.springapp.Model.Alert;

@Repository
public interface AlertRepository extends JpaRepository<Alert, Long> {

    // JPQL: all active alerts
    @Query("SELECT a FROM Alert a WHERE a.startTime <= :now AND a.endTime >= :now")
    List<Alert> findActiveAlerts(LocalDateTime now);

    // Derived: filter by severity (with pagination)
    Page<Alert> findBySeverityIgnoreCase(String severity, Pageable pageable);
}
