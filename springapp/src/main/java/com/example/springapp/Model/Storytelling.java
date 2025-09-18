package com.example.springapp.Model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class Storytelling {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    @Column(length = 2000)          // allow long stories
    private String storyText;
    private String author;
}