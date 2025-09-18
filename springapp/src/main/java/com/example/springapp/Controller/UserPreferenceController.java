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

import com.example.springapp.Model.UserPreference;
import com.example.springapp.Service.UserPreferenceService;

@RestController
@RequestMapping("/api/user-preferences")
public class UserPreferenceController {

    private final UserPreferenceService service;

    public UserPreferenceController(UserPreferenceService service) {
        this.service = service;
    }

    // Basic CRUD operations
    @GetMapping
    public Page<UserPreference> getAllUserPreferences(Pageable pageable) {
        return service.getAllUserPreferences(pageable);
    }

    @GetMapping("/all")
    public List<UserPreference> getAllUserPreferencesList() {
        return service.getAllUserPreferences();
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserPreference> getUserPreferenceById(@PathVariable Long id) {
        return service.getUserPreferenceById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public UserPreference createUserPreference(@RequestBody UserPreference preference) {
        return service.createUserPreference(preference);
    }

    @PutMapping("/{id}")
    public ResponseEntity<UserPreference> updateUserPreference(@PathVariable Long id, @RequestBody UserPreference preference) {
        preference.setId(id);
        return ResponseEntity.ok(service.updateUserPreference(preference));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUserPreference(@PathVariable Long id) {
        service.deleteUserPreference(id);
        return ResponseEntity.noContent().build();
    }

    // Pagination and search endpoints
    @GetMapping("/search/unit")
    public Page<UserPreference> getByPreferredUnit(@RequestParam String preferredUnit, Pageable pageable) {
        return service.getByPreferredUnit(preferredUnit, pageable);
    }

    @GetMapping("/search/notifications")
    public Page<UserPreference> getByNotificationsEnabled(@RequestParam boolean notificationsEnabled, Pageable pageable) {
        return service.getByNotificationsEnabled(notificationsEnabled, pageable);
    }

    @GetMapping("/search/theme")
    public Page<UserPreference> getByTheme(@RequestParam String theme, Pageable pageable) {
        return service.getByTheme(theme, pageable);
    }

    @GetMapping("/search/unit-notifications")
    public Page<UserPreference> getByPreferredUnitAndNotificationsEnabled(
            @RequestParam String preferredUnit, 
            @RequestParam boolean notificationsEnabled, 
            Pageable pageable) {
        return service.getByPreferredUnitAndNotificationsEnabled(preferredUnit, notificationsEnabled, pageable);
    }

    @GetMapping("/search/unit-theme")
    public Page<UserPreference> getByPreferredUnitAndTheme(
            @RequestParam String preferredUnit, 
            @RequestParam String theme, 
            Pageable pageable) {
        return service.getByPreferredUnitAndTheme(preferredUnit, theme, pageable);
    }

    @GetMapping("/search/notifications-theme")
    public Page<UserPreference> getByNotificationsEnabledAndTheme(
            @RequestParam boolean notificationsEnabled, 
            @RequestParam String theme, 
            Pageable pageable) {
        return service.getByNotificationsEnabledAndTheme(notificationsEnabled, theme, pageable);
    }

    @GetMapping("/search/all-criteria")
    public Page<UserPreference> getByAllCriteria(
            @RequestParam String preferredUnit, 
            @RequestParam boolean notificationsEnabled, 
            @RequestParam String theme, 
            Pageable pageable) {
        return service.getByAllCriteria(preferredUnit, notificationsEnabled, theme, pageable);
    }

    @GetMapping("/ordered/unit")
    public Page<UserPreference> getAllOrderedByPreferredUnit(Pageable pageable) {
        return service.getAllOrderedByPreferredUnit(pageable);
    }

    @GetMapping("/ordered/theme-unit")
    public Page<UserPreference> getAllOrderedByThemeAndPreferredUnit(Pageable pageable) {
        return service.getAllOrderedByThemeAndPreferredUnit(pageable);
    }

    @GetMapping("/units")
    public List<String> getDistinctPreferredUnits() {
        return service.getDistinctPreferredUnits();
    }

    @GetMapping("/themes")
    public List<String> getDistinctThemes() {
        return service.getDistinctThemes();
    }

    @GetMapping("/count/unit/{preferredUnit}")
    public long countByPreferredUnit(@PathVariable String preferredUnit) {
        return service.countByPreferredUnit(preferredUnit);
    }

    @GetMapping("/count/theme/{theme}")
    public long countByTheme(@PathVariable String theme) {
        return service.countByTheme(theme);
    }

    @GetMapping("/count/notifications/{notificationsEnabled}")
    public long countByNotificationsEnabled(@PathVariable boolean notificationsEnabled) {
        return service.countByNotificationsEnabled(notificationsEnabled);
    }

    // Utility endpoint to clear all data (for testing purposes)
    @DeleteMapping("/clear-all")
    public ResponseEntity<Void> clearAllData() {
        service.clearAllData();
        return ResponseEntity.noContent().build();
    }
}
