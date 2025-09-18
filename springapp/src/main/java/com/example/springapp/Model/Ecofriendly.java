package com.example.springapp.Model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class Ecofriendly {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String tipTitle;       // short heading for the tip
    private String description;    // detailed eco tip
    private String category;       // e.g. Energy, Recycling
}
