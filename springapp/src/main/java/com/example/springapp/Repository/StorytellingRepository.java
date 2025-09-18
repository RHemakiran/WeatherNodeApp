package com.example.springapp.Repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.springapp.Model.Storytelling;

@Repository
public interface StorytellingRepository extends JpaRepository<Storytelling, Long> {
    
    // JPQL: Find by title containing text (case-insensitive) with pagination
    @Query("SELECT s FROM Storytelling s WHERE LOWER(s.title) LIKE LOWER(CONCAT('%', :title, '%'))")
    Page<Storytelling> findByTitleContainingJPQL(@Param("title") String title, Pageable pageable);
    
    // JPQL: Find by author (case-insensitive) with pagination
    @Query("SELECT s FROM Storytelling s WHERE LOWER(s.author) = LOWER(:author)")
    Page<Storytelling> findByAuthorJPQL(@Param("author") String author, Pageable pageable);
    
    // JPQL: Find by story text containing text (case-insensitive) with pagination
    @Query("SELECT s FROM Storytelling s WHERE LOWER(s.storyText) LIKE LOWER(CONCAT('%', :storyText, '%'))")
    Page<Storytelling> findByStoryTextContainingJPQL(@Param("storyText") String storyText, Pageable pageable);
    
    // JPQL: Find by title and author with pagination
    @Query("SELECT s FROM Storytelling s WHERE LOWER(s.title) LIKE LOWER(CONCAT('%', :title, '%')) AND LOWER(s.author) = LOWER(:author)")
    Page<Storytelling> findByTitleAndAuthorJPQL(@Param("title") String title, @Param("author") String author, Pageable pageable);
    
    // JPQL: Find by author and story text containing with pagination
    @Query("SELECT s FROM Storytelling s WHERE LOWER(s.author) = LOWER(:author) AND LOWER(s.storyText) LIKE LOWER(CONCAT('%', :storyText, '%'))")
    Page<Storytelling> findByAuthorAndStoryTextContainingJPQL(@Param("author") String author, @Param("storyText") String storyText, Pageable pageable);
    
    // JPQL: Find all stories ordered by title
    @Query("SELECT s FROM Storytelling s ORDER BY s.title ASC")
    Page<Storytelling> findAllOrderedByTitle(Pageable pageable);
    
    // JPQL: Find all stories ordered by author and title
    @Query("SELECT s FROM Storytelling s ORDER BY s.author ASC, s.title ASC")
    Page<Storytelling> findAllOrderedByAuthorAndTitle(Pageable pageable);
    
    // JPQL: Find stories with minimum length
    @Query("SELECT s FROM Storytelling s WHERE LENGTH(s.storyText) >= :minLength")
    Page<Storytelling> findByMinLengthJPQL(@Param("minLength") int minLength, Pageable pageable);
    
    // JPQL: Find stories with maximum length
    @Query("SELECT s FROM Storytelling s WHERE LENGTH(s.storyText) <= :maxLength")
    Page<Storytelling> findByMaxLengthJPQL(@Param("maxLength") int maxLength, Pageable pageable);
    
    // JPQL: Find stories within length range
    @Query("SELECT s FROM Storytelling s WHERE LENGTH(s.storyText) BETWEEN :minLength AND :maxLength")
    Page<Storytelling> findByLengthRangeJPQL(@Param("minLength") int minLength, @Param("maxLength") int maxLength, Pageable pageable);
    
    // JPQL: Count stories by author
    @Query("SELECT COUNT(s) FROM Storytelling s WHERE LOWER(s.author) = LOWER(:author)")
    long countByAuthorJPQL(@Param("author") String author);
    
    // JPQL: Find distinct authors
    @Query("SELECT DISTINCT s.author FROM Storytelling s ORDER BY s.author ASC")
    java.util.List<String> findDistinctAuthors();
}
