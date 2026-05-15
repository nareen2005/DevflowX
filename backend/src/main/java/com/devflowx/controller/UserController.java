package com.devflowx.controller;

import com.devflowx.dto.ApiResponse;
import com.devflowx.entity.User;
import com.devflowx.repository.UserRepository;
import com.devflowx.security.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
@Tag(name = "Users", description = "User Management APIs")
public class UserController {

    private final UserRepository userRepository;
    private final SecurityUtils securityUtils;

    @GetMapping
    @Operation(summary = "Get all users")
    public ResponseEntity<ApiResponse<List<User>>> getAll() {
        List<User> users = userRepository.findAll();
        users.forEach(u -> u.setPassword(null));
        return ResponseEntity.ok(ApiResponse.success(users));
    }

    @GetMapping("/me")
    @Operation(summary = "Get current user profile")
    public ResponseEntity<ApiResponse<User>> getCurrentUser() {
        User user = securityUtils.getCurrentUser();
        user.setPassword(null);
        return ResponseEntity.ok(ApiResponse.success(user));
    }

    @PutMapping("/me")
    @Operation(summary = "Update current user profile")
    public ResponseEntity<ApiResponse<User>> updateProfile(@RequestBody Map<String, String> updates) {
        User user = securityUtils.getCurrentUser();
        if (updates.containsKey("fullName")) user.setFullName(updates.get("fullName"));
        if (updates.containsKey("bio")) user.setBio(updates.get("bio"));
        if (updates.containsKey("department")) user.setDepartment(updates.get("department"));
        if (updates.containsKey("avatar")) user.setAvatar(updates.get("avatar"));
        user = userRepository.save(user);
        user.setPassword(null);
        return ResponseEntity.ok(ApiResponse.success("Profile updated", user));
    }
}
