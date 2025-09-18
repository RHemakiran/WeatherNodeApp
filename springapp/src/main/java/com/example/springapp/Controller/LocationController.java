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

import com.example.springapp.Model.Location;
import com.example.springapp.Service.LocationService;

@RestController
@RequestMapping("/api/locations")
public class LocationController {

    private final LocationService service;

    public LocationController(LocationService service) {
        this.service = service;
    }

    // Basic CRUD operations
    @GetMapping
    public Page<Location> getAllLocations(Pageable pageable) {
        return service.getAllLocations(pageable);
    }

    @GetMapping("/all")
    public List<Location> getAllLocationsList() {
        return service.getAllLocations();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Location> getLocationById(@PathVariable Long id) {
        return service.getLocationById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Location createLocation(@RequestBody Location location) {
        return service.createLocation(location);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Location> updateLocation(@PathVariable Long id, @RequestBody Location location) {
        location.setId(id);
        return ResponseEntity.ok(service.updateLocation(location));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLocation(@PathVariable Long id) {
        service.deleteLocation(id);
        return ResponseEntity.noContent().build();
    }

    // Pagination and search endpoints
    @GetMapping("/search/city")
    public Page<Location> getByCityNameContaining(@RequestParam String cityName, Pageable pageable) {
        return service.getByCityNameContaining(cityName, pageable);
    }

    @GetMapping("/country/{countryCode}")
    public Page<Location> getByCountryCode(@PathVariable String countryCode, Pageable pageable) {
        return service.getByCountryCode(countryCode, pageable);
    }

    @GetMapping("/search/combined")
    public Page<Location> getByCityNameAndCountryCode(
            @RequestParam String cityName, 
            @RequestParam String countryCode, 
            Pageable pageable) {
        return service.getByCityNameAndCountryCode(cityName, countryCode, pageable);
    }

    @GetMapping("/search/latitude")
    public Page<Location> getByLatitudeRange(
            @RequestParam double minLat, 
            @RequestParam double maxLat, 
            Pageable pageable) {
        return service.getByLatitudeRange(minLat, maxLat, pageable);
    }

    @GetMapping("/search/longitude")
    public Page<Location> getByLongitudeRange(
            @RequestParam double minLng, 
            @RequestParam double maxLng, 
            Pageable pageable) {
        return service.getByLongitudeRange(minLng, maxLng, pageable);
    }

    @GetMapping("/search/bounding-box")
    public Page<Location> getByBoundingBox(
            @RequestParam double minLat, 
            @RequestParam double maxLat,
            @RequestParam double minLng, 
            @RequestParam double maxLng, 
            Pageable pageable) {
        return service.getByBoundingBox(minLat, maxLat, minLng, maxLng, pageable);
    }

    @GetMapping("/ordered/city")
    public Page<Location> getAllOrderedByCityName(Pageable pageable) {
        return service.getAllOrderedByCityName(pageable);
    }

    @GetMapping("/ordered/country-city")
    public Page<Location> getAllOrderedByCountryAndCity(Pageable pageable) {
        return service.getAllOrderedByCountryAndCity(pageable);
    }

    @GetMapping("/countries")
    public List<String> getDistinctCountryCodes() {
        return service.getDistinctCountryCodes();
    }

    @GetMapping("/count/country/{countryCode}")
    public long countByCountryCode(@PathVariable String countryCode) {
        return service.countByCountryCode(countryCode);
    }
}
