package com.example.springapp.Service;

import com.example.springapp.Model.Alert;
import com.example.springapp.Repository.AlertRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class AlertService {

    private final AlertRepository repo;
    public AlertService(AlertRepository repo) { this.repo = repo; }

    public Page<Alert> getAll(Pageable pageable) { return repo.findAll(pageable); }
    public Optional<Alert> getById(Long id) { return repo.findById(id); }
    public Alert save(Alert a) { return repo.save(a); }
    public void delete(Long id) { repo.deleteById(id); }

    public List<Alert> getActive() { return repo.findActiveAlerts(LocalDateTime.now()); }
    public Page<Alert> getBySeverity(String severity, Pageable pageable) {
        return repo.findBySeverityIgnoreCase(severity, pageable);
    }
}
