package com.hwtracker.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "savings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Savings {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id")
    private Long userId;

    private Double amount;
    
    @Column(name = "transaction_type")
    private String transactionType; // ADD or WITHDRAW
    
    private String purpose;
    private String description;
    private String date; // ISO string
    private String time;
    
    @Column(name = "created_at", updatable = false)
    private String createdAt;
    
    @Column(name = "updated_at")
    private String updatedAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = java.time.Instant.now().toString();
        this.updatedAt = this.createdAt;
    }
    
    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = java.time.Instant.now().toString();
    }
}
