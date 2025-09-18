package com.example.springapp.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.springapp.Model.Location;
import com.example.springapp.Repository.LocationRepository;

@Service
public class LocationService {

    private final LocationRepository repo;

    public LocationService(LocationRepository repo) {
        this.repo = repo;
    }

    // Basic CRUD operations
    public List<Location> getAllLocations() {
        return repo.findAll();
    }

    public Page<Location> getAllLocations(Pageable pageable) {
        return repo.findAll(pageable);
    }

    public Optional<Location> getLocationById(Long id) {
        return repo.findById(id);
    }

    public Location createLocation(Location location) {
        // Ensure ID is null for new entities to avoid merge conflicts
        location.setId(null);
        return repo.save(location);
    }

    public Location updateLocation(Location location) {
        return repo.save(location);
    }

    public void deleteLocation(Long id) {
        repo.deleteById(id);
    }

    // Pagination and JPQL query methods
    public Page<Location> getByCityNameContaining(String cityName, Pageable pageable) {
        return repo.findByCityNameContainingJPQL(cityName, pageable);
    }

    public Page<Location> getByCountryCode(String countryCode, Pageable pageable) {
        return repo.findByCountryCodeJPQL(countryCode, pageable);
    }

    public Page<Location> getByCityNameAndCountryCode(String cityName, String countryCode, Pageable pageable) {
        return repo.findByCityNameAndCountryCodeJPQL(cityName, countryCode, pageable);
    }

    public Page<Location> getByLatitudeRange(double minLat, double maxLat, Pageable pageable) {
        return repo.findByLatitudeRangeJPQL(minLat, maxLat, pageable);
    }

    public Page<Location> getByLongitudeRange(double minLng, double maxLng, Pageable pageable) {
        return repo.findByLongitudeRangeJPQL(minLng, maxLng, pageable);
    }

    public Page<Location> getByBoundingBox(double minLat, double maxLat, double minLng, double maxLng, Pageable pageable) {
        return repo.findByBoundingBoxJPQL(minLat, maxLat, minLng, maxLng, pageable);
    }

    public Page<Location> getAllOrderedByCityName(Pageable pageable) {
        return repo.findAllOrderedByCityName(pageable);
    }

    public Page<Location> getAllOrderedByCountryAndCity(Pageable pageable) {
        return repo.findAllOrderedByCountryAndCity(pageable);
    }

    public long countByCountryCode(String countryCode) {
        return repo.countByCountryCodeJPQL(countryCode);
    }

    public List<String> getDistinctCountryCodes() {
        return repo.findDistinctCountryCodes();
    }
}
