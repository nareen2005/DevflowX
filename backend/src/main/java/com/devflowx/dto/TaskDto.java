package com.devflowx.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class TaskDto {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class CreateRequest {
        @NotBlank private String title;
        private String description;
        private String status;
        private String priority;
        private String type;
        private String tags;
        private Integer storyPoints;
        private LocalDate dueDate;
        private Long sprintId;
        private Long assigneeId;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class UpdateStatusRequest {
        @NotBlank private String status;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private String title;
        private String description;
        private String status;
        private String priority;
        private String type;
        private String tags;
        private Integer storyPoints;
        private LocalDate dueDate;
        private Long projectId;
        private String projectName;
        private Long sprintId;
        private String sprintName;
        private Long assigneeId;
        private String assigneeName;
        private String assigneeAvatar;
        private Long reporterId;
        private String reporterName;
        private int commentCount;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
    }
}
