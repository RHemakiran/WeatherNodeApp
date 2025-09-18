package com.example.springapp.Controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.springapp.Model.Ecofriendly;
import com.example.springapp.Service.EcofriendlyService;

@RestController
@RequestMapping("/api/ecofriendly")
public class EcofriendlyController {

    private final EcofriendlyService service;

    public EcofriendlyController(EcofriendlyService service) {
        this.service = service;
    }

    // Basic CRUD operations
    @GetMapping
    public Page<Ecofriendly> getAllEcofriendlyTips(Pageable pageable) {
        return service.getAllEcofriendlyTips(pageable);
    }

    @GetMapping("/all")
    public List<Ecofriendly> getAllEcofriendlyTipsList() {
        return service.getAllEcofriendlyTips();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Ecofriendly> getEcofriendlyById(@PathVariable Long id) {
        return service.getEcofriendlyById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Ecofriendly createEcofriendly(@RequestBody Ecofriendly ecofriendly) {
        return service.createEcofriendly(ecofriendly);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Ecofriendly> updateEcofriendly(@PathVariable Long id, @RequestBody Ecofriendly ecofriendly) {
        ecofriendly.setId(id);
        return ResponseEntity.ok(service.updateEcofriendly(ecofriendly));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEcofriendly(@PathVariable Long id) {
        service.deleteEcofriendly(id);
        return ResponseEntity.noContent().build();
    }

    // Pagination and search endpoints
    @GetMapping("/category/{category}")
    public Page<Ecofriendly> getByCategory(@PathVariable String category, Pageable pageable) {
        return service.getByCategory(category, pageable);
    }

    @GetMapping("/search/title")
    public Page<Ecofriendly> getByTipTitleContaining(@RequestParam String title, Pageable pageable) {
        return service.getByTipTitleContaining(title, pageable);
    }

    @GetMapping("/search/description")
    public Page<Ecofriendly> getByDescriptionContaining(@RequestParam String description, Pageable pageable) {
        return service.getByDescriptionContaining(description, pageable);
    }

    @GetMapping("/search/combined")
    public Page<Ecofriendly> getByCategoryAndTipTitleContaining(
            @RequestParam String category, 
            @RequestParam String title, 
            Pageable pageable) {
        return service.getByCategoryAndTipTitleContaining(category, title, pageable);
    }

    @GetMapping("/ordered")
    public Page<Ecofriendly> getAllOrderedByCategoryAndTitle(Pageable pageable) {
        return service.getAllOrderedByCategoryAndTitle(pageable);
    }

    @GetMapping("/categories")
    public List<String> getDistinctCategories() {
        return service.getDistinctCategories();
    }

    @GetMapping("/count/category/{category}")
    public long countByCategory(@PathVariable String category) {
        return service.countByCategory(category);
    }
}
