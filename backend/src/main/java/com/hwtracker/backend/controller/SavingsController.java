package com.hwtracker.backend.controller;

import com.hwtracker.backend.entity.Savings;
import com.hwtracker.backend.repository.SavingsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/savings")
public class SavingsController {

    @Autowired
    private SavingsRepository savingsRepository;

    @GetMapping("/{userId}")
    public ResponseEntity<List<Savings>> getSavings(@PathVariable Long userId) {
        List<Savings> savingsList = savingsRepository.findByUserIdOrderByDateDesc(userId);
        return ResponseEntity.ok(savingsList);
    }

    @PostMapping("/{userId}")
    public ResponseEntity<Savings> addSavings(@PathVariable Long userId, @RequestBody Savings savings) {
        savings.setUserId(userId);
        Savings saved = savingsRepository.save(savings);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{savingsId}")
    public ResponseEntity<?> deleteSavings(@PathVariable Long savingsId) {
        savingsRepository.deleteById(savingsId);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{savingsId}")
    public ResponseEntity<Savings> updateSavings(@PathVariable Long savingsId, @RequestBody Savings savingsDetails) {
        return savingsRepository.findById(savingsId)
                .map(savings -> {
                    savings.setAmount(savingsDetails.getAmount());
                    savings.setTransactionType(savingsDetails.getTransactionType());
                    savings.setPurpose(savingsDetails.getPurpose());
                    savings.setDescription(savingsDetails.getDescription());
                    savings.setDate(savingsDetails.getDate());
                    savings.setTime(savingsDetails.getTime());
                    Savings updated = savingsRepository.save(savings);
                    return ResponseEntity.ok(updated);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
