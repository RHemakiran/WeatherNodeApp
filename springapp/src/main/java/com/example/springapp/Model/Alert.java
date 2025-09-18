package com.example.springapp.Model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
public class Alert {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String message;
    private String severity;       // e.g. Warning, Advisory
    private LocalDateTime startTime;
    private LocalDateTime endTime;
}