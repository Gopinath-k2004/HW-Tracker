package com.hwtracker.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "user_profiles")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Link to User
    @Column(name = "user_id", unique = true)
    private Long userId;

    // Health
    private Double weight;
    private Double height;
    private Integer age;
    private String gender;
    private String goal; // e.g. "Weight Loss", "Muscle Building"
    private String activityLevel;
    
    // Wealth
    private String profession;
    private Double monthlySalary;
    private Double monthlyExpenses;
    private Double existingSavings;
    private Double existingInvestments;
    private Double emergencyFund;
    private String riskTolerance;
}
