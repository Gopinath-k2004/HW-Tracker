package com.hwtracker.backend.controller;
import com.hwtracker.backend.entity.FoodEntry;
import com.hwtracker.backend.repository.FoodEntryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/food")
public class FoodController {

    @Autowired
    private FoodEntryRepository foodEntryRepository;

    @GetMapping("/{userId}")
    public ResponseEntity<?> getFoodEntries(@PathVariable Long userId) {
        List<FoodEntry> entries = foodEntryRepository.findByUserIdOrderByTimestampDesc(userId);
        return ResponseEntity.ok(entries);
    }

   @PostMapping("/{userId}")
public ResponseEntity<?> addFoodEntry(@PathVariable Long userId, @RequestBody FoodEntry entry) {

    entry.setUserId(userId);

    // Automatically store date and timestamp
    entry.setTimestamp(System.currentTimeMillis());
    entry.setDate(LocalDate.now().toString());

    FoodEntry saved = foodEntryRepository.save(entry);

    return ResponseEntity.ok(saved);
}
    
    @DeleteMapping("/{entryId}")
    public ResponseEntity<?> deleteFoodEntry(@PathVariable Long entryId) {
        foodEntryRepository.deleteById(entryId);
        return ResponseEntity.ok().build();
    }
}
