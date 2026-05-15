package com.devflowx.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public class SprintDto {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class CreateRequest {
        @NotBlank private String name;
        private String goal;
        private LocalDate startDate;
        private LocalDate endDate;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private String name;
        private String goal;
        private String status;
        private LocalDate startDate;
        private LocalDate endDate;
        private Long projectId;
        private String projectName;
        private long totalTasks;
        private long completedTasks;
        private long inProgressTasks;
        private LocalDateTime createdAt;
    }
}
