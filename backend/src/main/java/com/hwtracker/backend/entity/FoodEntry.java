package com.hwtracker.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "food_entries")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FoodEntry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id")
    private Long userId;

    private Long timestamp;
    private String mealType; // morning, afternoon, evening, night
    private String foodName;
    private String date; // ISO string

    // Nutrients
    private Double calories;
    private Double protein;
    private Double carbs;
    private Double fats;

    private Integer consumedQuantity;
    private String unit;
}
