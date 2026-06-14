package com.hwtracker.backend.repository;

import com.hwtracker.backend.entity.Savings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SavingsRepository extends JpaRepository<Savings, Long> {
    List<Savings> findByUserIdOrderByDateDesc(Long userId);
}
