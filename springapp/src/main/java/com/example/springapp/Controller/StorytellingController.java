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

import com.example.springapp.Model.Storytelling;
import com.example.springapp.Service.StorytellingService;

@RestController
@RequestMapping("/api/stories")
public class StorytellingController {

    private final StorytellingService service;

    public StorytellingController(StorytellingService service) {
        this.service = service;
    }

    // Basic CRUD operations
    @GetMapping
    public Page<Storytelling> getAllStories(Pageable pageable) {
        return service.getAllStories(pageable);
    }

    @GetMapping("/all")
    public List<Storytelling> getAllStoriesList() {
        return service.getAllStories();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Storytelling> getStoryById(@PathVariable Long id) {
        return service.getStoryById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Storytelling createStory(@RequestBody Storytelling story) {
        return service.createStory(story);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Storytelling> updateStory(@PathVariable Long id, @RequestBody Storytelling story) {
        story.setId(id);
        return ResponseEntity.ok(service.updateStory(story));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStory(@PathVariable Long id) {
        service.deleteStory(id);
        return ResponseEntity.noContent().build();
    }

    // Pagination and search endpoints
    @GetMapping("/search/title")
    public Page<Storytelling> getByTitleContaining(@RequestParam String title, Pageable pageable) {
        return service.getByTitleContaining(title, pageable);
    }

    @GetMapping("/author/{author}")
    public Page<Storytelling> getByAuthor(@PathVariable String author, Pageable pageable) {
        return service.getByAuthor(author, pageable);
    }

    @GetMapping("/search/content")
    public Page<Storytelling> getByStoryTextContaining(@RequestParam String storyText, Pageable pageable) {
        return service.getByStoryTextContaining(storyText, pageable);
    }

    @GetMapping("/search/combined")
    public Page<Storytelling> getByTitleAndAuthor(
            @RequestParam String title, 
            @RequestParam String author, 
            Pageable pageable) {
        return service.getByTitleAndAuthor(title, author, pageable);
    }

    @GetMapping("/search/author-content")
    public Page<Storytelling> getByAuthorAndStoryTextContaining(
            @RequestParam String author, 
            @RequestParam String storyText, 
            Pageable pageable) {
        return service.getByAuthorAndStoryTextContaining(author, storyText, pageable);
    }

    @GetMapping("/ordered/title")
    public Page<Storytelling> getAllOrderedByTitle(Pageable pageable) {
        return service.getAllOrderedByTitle(pageable);
    }

    @GetMapping("/ordered/author-title")
    public Page<Storytelling> getAllOrderedByAuthorAndTitle(Pageable pageable) {
        return service.getAllOrderedByAuthorAndTitle(pageable);
    }

    @GetMapping("/search/length/min")
    public Page<Storytelling> getByMinLength(@RequestParam int minLength, Pageable pageable) {
        return service.getByMinLength(minLength, pageable);
    }

    @GetMapping("/search/length/max")
    public Page<Storytelling> getByMaxLength(@RequestParam int maxLength, Pageable pageable) {
        return service.getByMaxLength(maxLength, pageable);
    }

    @GetMapping("/search/length/range")
    public Page<Storytelling> getByLengthRange(
            @RequestParam int minLength, 
            @RequestParam int maxLength, 
            Pageable pageable) {
        return service.getByLengthRange(minLength, maxLength, pageable);
    }

    @GetMapping("/authors")
    public List<String> getDistinctAuthors() {
        return service.getDistinctAuthors();
    }

    @GetMapping("/count/author/{author}")
    public long countByAuthor(@PathVariable String author) {
        return service.countByAuthor(author);
    }
}
