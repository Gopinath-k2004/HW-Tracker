package com.hwtracker.backend.controller;

import com.hwtracker.backend.entity.UserProfile;
import com.hwtracker.backend.repository.UserProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/profile")
public class UserProfileController {

    @Autowired
    private UserProfileRepository profileRepository;

    @GetMapping("/{userId}")
    public ResponseEntity<?> getProfile(@PathVariable Long userId) {
        Optional<UserProfile> profile = profileRepository.findByUserId(userId);
        return profile.map(ResponseEntity::ok)
                      .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/{userId}")
    public ResponseEntity<?> saveProfile(@PathVariable Long userId, @RequestBody UserProfile profile) {
        Optional<UserProfile> existingOpt = profileRepository.findByUserId(userId);
        if (existingOpt.isPresent()) {
            UserProfile existing = existingOpt.get();
            // Update fields
            profile.setId(existing.getId());
        }
        profile.setUserId(userId);
        UserProfile saved = profileRepository.save(profile);
        return ResponseEntity.ok(saved);
    }
}
