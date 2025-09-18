package com.example.springapp.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.springapp.Model.Ecofriendly;
import com.example.springapp.Repository.EcofriendlyRepository;

@Service
public class EcofriendlyService {

    private final EcofriendlyRepository repo;

    public EcofriendlyService(EcofriendlyRepository repo) {
        this.repo = repo;
    }

    // Basic CRUD operations
    public List<Ecofriendly> getAllEcofriendlyTips() {
        return repo.findAll();
    }

    public Page<Ecofriendly> getAllEcofriendlyTips(Pageable pageable) {
        return repo.findAll(pageable);
    }

    public Optional<Ecofriendly> getEcofriendlyById(Long id) {
        return repo.findById(id);
    }

    public Ecofriendly createEcofriendly(Ecofriendly ecofriendly) {
        // Ensure ID is null for new entities to avoid merge conflicts
        ecofriendly.setId(null);
        return repo.save(ecofriendly);
    }

    public Ecofriendly updateEcofriendly(Ecofriendly ecofriendly) {
        return repo.save(ecofriendly);
    }

    public void deleteEcofriendly(Long id) {
        repo.deleteById(id);
    }

    // Pagination and JPQL query methods
    public Page<Ecofriendly> getByCategory(String category, Pageable pageable) {
        return repo.findByCategoryJPQL(category, pageable);
    }

    public Page<Ecofriendly> getByTipTitleContaining(String title, Pageable pageable) {
        return repo.findByTipTitleContainingJPQL(title, pageable);
    }

    public Page<Ecofriendly> getByDescriptionContaining(String description, Pageable pageable) {
        return repo.findByDescriptionContainingJPQL(description, pageable);
    }

    public Page<Ecofriendly> getByCategoryAndTipTitleContaining(String category, String title, Pageable pageable) {
        return repo.findByCategoryAndTipTitleContainingJPQL(category, title, pageable);
    }

    public Page<Ecofriendly> getAllOrderedByCategoryAndTitle(Pageable pageable) {
        return repo.findAllOrderedByCategoryAndTitle(pageable);
    }

    public long countByCategory(String category) {
        return repo.countByCategoryJPQL(category);
    }

    public List<String> getDistinctCategories() {
        return repo.findDistinctCategories();
    }
}
