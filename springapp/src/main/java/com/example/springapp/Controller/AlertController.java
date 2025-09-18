package com.example.springapp.Controller;

import com.example.springapp.Model.Alert;
import com.example.springapp.Service.AlertService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alerts")
public class AlertController {

    private final AlertService service;
    public AlertController(AlertService service) { this.service = service; }

    @GetMapping
    public Page<Alert> all(Pageable pageable) { return service.getAll(pageable); }

    @GetMapping("/{id}")
    public ResponseEntity<Alert> byId(@PathVariable Long id) {
        return service.getById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Alert create(@RequestBody Alert a) { return service.save(a); }

    @PutMapping("/{id}")
    public ResponseEntity<Alert> update(@PathVariable Long id, @RequestBody Alert a) {
        a.setId(id); return ResponseEntity.ok(service.save(a));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id); return ResponseEntity.noContent().build();
    }

    // Custom
    @GetMapping("/active")
    public List<Alert> active() { return service.getActive(); }

    @GetMapping("/severity/{level}")
    public Page<Alert> bySeverity(@PathVariable String level, Pageable pageable) {
        return service.getBySeverity(level, pageable);
    }
}
