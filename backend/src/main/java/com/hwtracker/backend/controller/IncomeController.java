package com.hwtracker.backend.controller;

import com.hwtracker.backend.entity.Income;
import com.hwtracker.backend.repository.IncomeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/income")
public class IncomeController {

    @Autowired
    private IncomeRepository incomeRepository;

    @GetMapping("/{userId}")
    public ResponseEntity<List<Income>> getIncome(@PathVariable Long userId) {
        List<Income> incomes = incomeRepository.findByUserIdOrderByDateDesc(userId);
        return ResponseEntity.ok(incomes);
    }

    @PostMapping("/{userId}")
    public ResponseEntity<Income> addIncome(@PathVariable Long userId, @RequestBody Income income) {
        income.setUserId(userId);
        Income saved = incomeRepository.save(income);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{incomeId}")
    public ResponseEntity<?> deleteIncome(@PathVariable Long incomeId) {
        incomeRepository.deleteById(incomeId);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{incomeId}")
    public ResponseEntity<Income> updateIncome(@PathVariable Long incomeId, @RequestBody Income incomeDetails) {
        return incomeRepository.findById(incomeId)
                .map(income -> {
                    income.setAmount(incomeDetails.getAmount());
                    income.setSource(incomeDetails.getSource());
                    income.setCategory(incomeDetails.getCategory());
                    income.setDescription(incomeDetails.getDescription());
                    income.setDate(incomeDetails.getDate());
                    income.setTime(incomeDetails.getTime());
                    Income updated = incomeRepository.save(income);
                    return ResponseEntity.ok(updated);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
