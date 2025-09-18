package com.example.springapp.Repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.springapp.Model.Location;

@Repository
public interface LocationRepository extends JpaRepository<Location, Long> {
    
    // JPQL: Find by city name (case-insensitive) with pagination
    @Query("SELECT l FROM Location l WHERE LOWER(l.cityName) LIKE LOWER(CONCAT('%', :cityName, '%'))")
    Page<Location> findByCityNameContainingJPQL(@Param("cityName") String cityName, Pageable pageable);
    
    // JPQL: Find by country code (case-insensitive) with pagination
    @Query("SELECT l FROM Location l WHERE LOWER(l.countryCode) = LOWER(:countryCode)")
    Page<Location> findByCountryCodeJPQL(@Param("countryCode") String countryCode, Pageable pageable);
    
    // JPQL: Find by city name and country code with pagination
    @Query("SELECT l FROM Location l WHERE LOWER(l.cityName) LIKE LOWER(CONCAT('%', :cityName, '%')) AND LOWER(l.countryCode) = LOWER(:countryCode)")
    Page<Location> findByCityNameAndCountryCodeJPQL(@Param("cityName") String cityName, @Param("countryCode") String countryCode, Pageable pageable);
    
    // JPQL: Find locations within a latitude range with pagination
    @Query("SELECT l FROM Location l WHERE l.latitude BETWEEN :minLat AND :maxLat")
    Page<Location> findByLatitudeRangeJPQL(@Param("minLat") double minLat, @Param("maxLat") double maxLat, Pageable pageable);
    
    // JPQL: Find locations within a longitude range with pagination
    @Query("SELECT l FROM Location l WHERE l.longitude BETWEEN :minLng AND :maxLng")
    Page<Location> findByLongitudeRangeJPQL(@Param("minLng") double minLng, @Param("maxLng") double maxLng, Pageable pageable);
    
    // JPQL: Find locations within a bounding box with pagination
    @Query("SELECT l FROM Location l WHERE l.latitude BETWEEN :minLat AND :maxLat AND l.longitude BETWEEN :minLng AND :maxLng")
    Page<Location> findByBoundingBoxJPQL(@Param("minLat") double minLat, @Param("maxLat") double maxLat, 
                                        @Param("minLng") double minLng, @Param("maxLng") double maxLng, Pageable pageable);
    
    // JPQL: Find all locations ordered by city name
    @Query("SELECT l FROM Location l ORDER BY l.cityName ASC")
    Page<Location> findAllOrderedByCityName(Pageable pageable);
    
    // JPQL: Find all locations ordered by country code and city name
    @Query("SELECT l FROM Location l ORDER BY l.countryCode ASC, l.cityName ASC")
    Page<Location> findAllOrderedByCountryAndCity(Pageable pageable);
    
    // JPQL: Count locations by country code
    @Query("SELECT COUNT(l) FROM Location l WHERE LOWER(l.countryCode) = LOWER(:countryCode)")
    long countByCountryCodeJPQL(@Param("countryCode") String countryCode);
    
    // JPQL: Find distinct country codes
    @Query("SELECT DISTINCT l.countryCode FROM Location l ORDER BY l.countryCode ASC")
    java.util.List<String> findDistinctCountryCodes();
}
