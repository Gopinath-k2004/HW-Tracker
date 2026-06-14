package com.hwtracker.backend.repository;

import com.hwtracker.backend.entity.FoodEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FoodEntryRepository extends JpaRepository<FoodEntry, Long> {
    List<FoodEntry> findByUserIdOrderByTimestampDesc(Long userId);
}
