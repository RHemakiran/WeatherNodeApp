package com.example.springapp.Model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class UserPreference {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String preferredUnit;      // e.g. metric, imperial
    private boolean notificationsEnabled;
    private String theme;              // light, dark, system
}