package com.example.springapp.Repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.springapp.Model.Ecofriendly;

@Repository
public interface EcofriendlyRepository extends JpaRepository<Ecofriendly, Long> {
    
    // JPQL: Find by category with pagination
    @Query("SELECT e FROM Ecofriendly e WHERE LOWER(e.category) = LOWER(:category)")
    Page<Ecofriendly> findByCategoryJPQL(@Param("category") String category, Pageable pageable);
    
    // JPQL: Find by tip title containing text (case-insensitive) with pagination
    @Query("SELECT e FROM Ecofriendly e WHERE LOWER(e.tipTitle) LIKE LOWER(CONCAT('%', :title, '%'))")
    Page<Ecofriendly> findByTipTitleContainingJPQL(@Param("title") String title, Pageable pageable);
    
    // JPQL: Find by description containing text (case-insensitive) with pagination
    @Query("SELECT e FROM Ecofriendly e WHERE LOWER(e.description) LIKE LOWER(CONCAT('%', :description, '%'))")
    Page<Ecofriendly> findByDescriptionContainingJPQL(@Param("description") String description, Pageable pageable);
    
    // JPQL: Find by category and tip title containing text with pagination
    @Query("SELECT e FROM Ecofriendly e WHERE LOWER(e.category) = LOWER(:category) AND LOWER(e.tipTitle) LIKE LOWER(CONCAT('%', :title, '%'))")
    Page<Ecofriendly> findByCategoryAndTipTitleContainingJPQL(@Param("category") String category, @Param("title") String title, Pageable pageable);
    
    // JPQL: Find all tips ordered by category and tip title
    @Query("SELECT e FROM Ecofriendly e ORDER BY e.category ASC, e.tipTitle ASC")
    Page<Ecofriendly> findAllOrderedByCategoryAndTitle(Pageable pageable);
    
    // JPQL: Count tips by category
    @Query("SELECT COUNT(e) FROM Ecofriendly e WHERE LOWER(e.category) = LOWER(:category)")
    long countByCategoryJPQL(@Param("category") String category);
    
    // JPQL: Find distinct categories
    @Query("SELECT DISTINCT e.category FROM Ecofriendly e ORDER BY e.category ASC")
    java.util.List<String> findDistinctCategories();
}
