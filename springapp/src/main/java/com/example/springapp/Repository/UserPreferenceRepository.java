package com.example.springapp.Repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.springapp.Model.UserPreference;

@Repository
public interface UserPreferenceRepository extends JpaRepository<UserPreference, Long> {
    
    // JPQL: Find by preferred unit (case-insensitive) with pagination
    @Query("SELECT u FROM UserPreference u WHERE LOWER(u.preferredUnit) = LOWER(:preferredUnit)")
    Page<UserPreference> findByPreferredUnitJPQL(@Param("preferredUnit") String preferredUnit, Pageable pageable);
    
    // JPQL: Find by notifications enabled with pagination
    @Query("SELECT u FROM UserPreference u WHERE u.notificationsEnabled = :notificationsEnabled")
    Page<UserPreference> findByNotificationsEnabledJPQL(@Param("notificationsEnabled") boolean notificationsEnabled, Pageable pageable);
    
    // JPQL: Find by theme (case-insensitive) with pagination
    @Query("SELECT u FROM UserPreference u WHERE LOWER(u.theme) = LOWER(:theme)")
    Page<UserPreference> findByThemeJPQL(@Param("theme") String theme, Pageable pageable);
    
    // JPQL: Find by preferred unit and notifications enabled with pagination
    @Query("SELECT u FROM UserPreference u WHERE LOWER(u.preferredUnit) = LOWER(:preferredUnit) AND u.notificationsEnabled = :notificationsEnabled")
    Page<UserPreference> findByPreferredUnitAndNotificationsEnabledJPQL(@Param("preferredUnit") String preferredUnit, @Param("notificationsEnabled") boolean notificationsEnabled, Pageable pageable);
    
    // JPQL: Find by preferred unit and theme with pagination
    @Query("SELECT u FROM UserPreference u WHERE LOWER(u.preferredUnit) = LOWER(:preferredUnit) AND LOWER(u.theme) = LOWER(:theme)")
    Page<UserPreference> findByPreferredUnitAndThemeJPQL(@Param("preferredUnit") String preferredUnit, @Param("theme") String theme, Pageable pageable);
    
    // JPQL: Find by notifications enabled and theme with pagination
    @Query("SELECT u FROM UserPreference u WHERE u.notificationsEnabled = :notificationsEnabled AND LOWER(u.theme) = LOWER(:theme)")
    Page<UserPreference> findByNotificationsEnabledAndThemeJPQL(@Param("notificationsEnabled") boolean notificationsEnabled, @Param("theme") String theme, Pageable pageable);
    
    // JPQL: Find by all three criteria with pagination
    @Query("SELECT u FROM UserPreference u WHERE LOWER(u.preferredUnit) = LOWER(:preferredUnit) AND u.notificationsEnabled = :notificationsEnabled AND LOWER(u.theme) = LOWER(:theme)")
    Page<UserPreference> findByAllCriteriaJPQL(@Param("preferredUnit") String preferredUnit, @Param("notificationsEnabled") boolean notificationsEnabled, @Param("theme") String theme, Pageable pageable);
    
    // JPQL: Find all preferences ordered by preferred unit
    @Query("SELECT u FROM UserPreference u ORDER BY u.preferredUnit ASC")
    Page<UserPreference> findAllOrderedByPreferredUnit(Pageable pageable);
    
    // JPQL: Find all preferences ordered by theme and preferred unit
    @Query("SELECT u FROM UserPreference u ORDER BY u.theme ASC, u.preferredUnit ASC")
    Page<UserPreference> findAllOrderedByThemeAndPreferredUnit(Pageable pageable);
    
    // JPQL: Count preferences by preferred unit
    @Query("SELECT COUNT(u) FROM UserPreference u WHERE LOWER(u.preferredUnit) = LOWER(:preferredUnit)")
    long countByPreferredUnitJPQL(@Param("preferredUnit") String preferredUnit);
    
    // JPQL: Count preferences by theme
    @Query("SELECT COUNT(u) FROM UserPreference u WHERE LOWER(u.theme) = LOWER(:theme)")
    long countByThemeJPQL(@Param("theme") String theme);
    
    // JPQL: Count preferences by notifications enabled
    @Query("SELECT COUNT(u) FROM UserPreference u WHERE u.notificationsEnabled = :notificationsEnabled")
    long countByNotificationsEnabledJPQL(@Param("notificationsEnabled") boolean notificationsEnabled);
    
    // JPQL: Find distinct preferred units
    @Query("SELECT DISTINCT u.preferredUnit FROM UserPreference u ORDER BY u.preferredUnit ASC")
    java.util.List<String> findDistinctPreferredUnits();
    
    // JPQL: Find distinct themes
    @Query("SELECT DISTINCT u.theme FROM UserPreference u ORDER BY u.theme ASC")
    java.util.List<String> findDistinctThemes();
}