package com.devflowx.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public class ProjectDto {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class CreateRequest {
        @NotBlank private String name;
        private String description;
        @NotBlank private String projectKey;
        private String priority;
        private LocalDate startDate;
        private LocalDate endDate;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private String name;
        private String description;
        private String projectKey;
        private String priority;
        private String status;
        private LocalDate startDate;
        private LocalDate endDate;
        private String ownerName;
        private Long ownerId;
        private int memberCount;
        private long totalTasks;
        private long completedTasks;
        private int activeSprints;
        private List<MemberInfo> members;
        private LocalDateTime createdAt;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class MemberInfo {
        private Long id;
        private String username;
        private String fullName;
        private String avatar;
        private String role;
    }
}
