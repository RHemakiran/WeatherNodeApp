package com.example.springapp.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.springapp.Model.UserPreference;
import com.example.springapp.Repository.UserPreferenceRepository;

@Service
public class UserPreferenceService {

    private final UserPreferenceRepository repo;

    public UserPreferenceService(UserPreferenceRepository repo) {
        this.repo = repo;
    }

    // Basic CRUD operations
    public List<UserPreference> getAllUserPreferences() {
        return repo.findAll();
    }

    public Page<UserPreference> getAllUserPreferences(Pageable pageable) {
        return repo.findAll(pageable);
    }

    public Optional<UserPreference> getUserPreferenceById(Long id) {
        return repo.findById(id);
    }

    public UserPreference createUserPreference(UserPreference preference) {
        // Ensure ID is null for new entities to avoid merge conflicts
        preference.setId(null);
        return repo.save(preference);
    }

    public UserPreference updateUserPreference(UserPreference preference) {
        // Check if entity exists before updating
        if (preference.getId() != null && repo.existsById(preference.getId())) {
            return repo.save(preference);
        } else {
            throw new IllegalArgumentException("UserPreference with id " + preference.getId() + " not found");
        }
    }

    public void deleteUserPreference(Long id) {
        repo.deleteById(id);
    }

    // Pagination and JPQL query methods
    public Page<UserPreference> getByPreferredUnit(String preferredUnit, Pageable pageable) {
        return repo.findByPreferredUnitJPQL(preferredUnit, pageable);
    }

    public Page<UserPreference> getByNotificationsEnabled(boolean notificationsEnabled, Pageable pageable) {
        return repo.findByNotificationsEnabledJPQL(notificationsEnabled, pageable);
    }

    public Page<UserPreference> getByTheme(String theme, Pageable pageable) {
        return repo.findByThemeJPQL(theme, pageable);
    }

    public Page<UserPreference> getByPreferredUnitAndNotificationsEnabled(String preferredUnit, boolean notificationsEnabled, Pageable pageable) {
        return repo.findByPreferredUnitAndNotificationsEnabledJPQL(preferredUnit, notificationsEnabled, pageable);
    }

    public Page<UserPreference> getByPreferredUnitAndTheme(String preferredUnit, String theme, Pageable pageable) {
        return repo.findByPreferredUnitAndThemeJPQL(preferredUnit, theme, pageable);
    }

    public Page<UserPreference> getByNotificationsEnabledAndTheme(boolean notificationsEnabled, String theme, Pageable pageable) {
        return repo.findByNotificationsEnabledAndThemeJPQL(notificationsEnabled, theme, pageable);
    }

    public Page<UserPreference> getByAllCriteria(String preferredUnit, boolean notificationsEnabled, String theme, Pageable pageable) {
        return repo.findByAllCriteriaJPQL(preferredUnit, notificationsEnabled, theme, pageable);
    }

    public Page<UserPreference> getAllOrderedByPreferredUnit(Pageable pageable) {
        return repo.findAllOrderedByPreferredUnit(pageable);
    }

    public Page<UserPreference> getAllOrderedByThemeAndPreferredUnit(Pageable pageable) {
        return repo.findAllOrderedByThemeAndPreferredUnit(pageable);
    }

    public long countByPreferredUnit(String preferredUnit) {
        return repo.countByPreferredUnitJPQL(preferredUnit);
    }

    public long countByTheme(String theme) {
        return repo.countByThemeJPQL(theme);
    }

    public long countByNotificationsEnabled(boolean notificationsEnabled) {
        return repo.countByNotificationsEnabledJPQL(notificationsEnabled);
    }

    public List<String> getDistinctPreferredUnits() {
        return repo.findDistinctPreferredUnits();
    }

    public List<String> getDistinctThemes() {
        return repo.findDistinctThemes();
    }

    // Utility method to clear all data (for testing purposes)
    public void clearAllData() {
        repo.deleteAll();
    }
}
