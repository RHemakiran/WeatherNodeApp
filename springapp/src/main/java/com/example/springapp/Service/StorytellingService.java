package com.example.springapp.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.springapp.Model.Storytelling;
import com.example.springapp.Repository.StorytellingRepository;

@Service
public class StorytellingService {

    private final StorytellingRepository repo;

    public StorytellingService(StorytellingRepository repo) {
        this.repo = repo;
    }

    // Basic CRUD operations
    public List<Storytelling> getAllStories() {
        return repo.findAll();
    }

    public Page<Storytelling> getAllStories(Pageable pageable) {
        return repo.findAll(pageable);
    }

    public Optional<Storytelling> getStoryById(Long id) {
        return repo.findById(id);
    }

    public Storytelling createStory(Storytelling story) {
        // Ensure ID is null for new entities to avoid merge conflicts
        story.setId(null);
        return repo.save(story);
    }

    public Storytelling updateStory(Storytelling story) {
        return repo.save(story);
    }

    public void deleteStory(Long id) {
        repo.deleteById(id);
    }

    // Pagination and JPQL query methods
    public Page<Storytelling> getByTitleContaining(String title, Pageable pageable) {
        return repo.findByTitleContainingJPQL(title, pageable);
    }

    public Page<Storytelling> getByAuthor(String author, Pageable pageable) {
        return repo.findByAuthorJPQL(author, pageable);
    }

    public Page<Storytelling> getByStoryTextContaining(String storyText, Pageable pageable) {
        return repo.findByStoryTextContainingJPQL(storyText, pageable);
    }

    public Page<Storytelling> getByTitleAndAuthor(String title, String author, Pageable pageable) {
        return repo.findByTitleAndAuthorJPQL(title, author, pageable);
    }

    public Page<Storytelling> getByAuthorAndStoryTextContaining(String author, String storyText, Pageable pageable) {
        return repo.findByAuthorAndStoryTextContainingJPQL(author, storyText, pageable);
    }

    public Page<Storytelling> getAllOrderedByTitle(Pageable pageable) {
        return repo.findAllOrderedByTitle(pageable);
    }

    public Page<Storytelling> getAllOrderedByAuthorAndTitle(Pageable pageable) {
        return repo.findAllOrderedByAuthorAndTitle(pageable);
    }

    public Page<Storytelling> getByMinLength(int minLength, Pageable pageable) {
        return repo.findByMinLengthJPQL(minLength, pageable);
    }

    public Page<Storytelling> getByMaxLength(int maxLength, Pageable pageable) {
        return repo.findByMaxLengthJPQL(maxLength, pageable);
    }

    public Page<Storytelling> getByLengthRange(int minLength, int maxLength, Pageable pageable) {
        return repo.findByLengthRangeJPQL(minLength, maxLength, pageable);
    }

    public long countByAuthor(String author) {
        return repo.countByAuthorJPQL(author);
    }

    public List<String> getDistinctAuthors() {
        return repo.findDistinctAuthors();
    }
}
