package com.studenthub.dto;

import lombok.*;
import java.util.List;
import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardStatsDTO {
    private long totalStudents;
    private long totalDepartments;
    private long totalCourses;
    private Map<String, Long> departmentBreakdown;
    private List<StudentDTO> recentRegistrations;
}
