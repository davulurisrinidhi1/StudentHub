package com.studenthub.service.impl;

import com.studenthub.dto.DashboardStatsDTO;
import com.studenthub.dto.StudentDTO;
import com.studenthub.entity.Student;
import com.studenthub.repository.StudentRepository;
import com.studenthub.service.DashboardService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DashboardServiceImpl implements DashboardService {

    private static final Logger logger = LoggerFactory.getLogger(DashboardServiceImpl.class);

    @Autowired
    private StudentRepository studentRepository;

    @Override
    @Transactional(readOnly = true)
    public DashboardStatsDTO getDashboardStats() {
        logger.info("Generating dashboard analytics metrics...");

        long totalStudents = studentRepository.count();
        long totalDepartments = studentRepository.countDistinctDepartments();
        long totalCourses = studentRepository.countDistinctCourses();

        // Department breakdown
        List<Object[]> rawDepBreakdown = studentRepository.getStudentsCountByDepartment();
        Map<String, Long> departmentBreakdown = new HashMap<>();
        for (Object[] row : rawDepBreakdown) {
            String department = (row[0] != null) ? row[0].toString() : "Unknown";
            Long count = (row[1] != null) ? (Long) row[1] : 0L;
            departmentBreakdown.put(department, count);
        }

        // Recent 5 registrations
        List<Student> recentStudents = studentRepository.findTop5ByOrderByCreatedAtDesc();
        List<StudentDTO> recentRegistrations = recentStudents.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        logger.info("Dashboard stats gathered successfully. Total students: {}", totalStudents);

        return DashboardStatsDTO.builder()
                .totalStudents(totalStudents)
                .totalDepartments(totalDepartments)
                .totalCourses(totalCourses)
                .departmentBreakdown(departmentBreakdown)
                .recentRegistrations(recentRegistrations)
                .build();
    }

    private StudentDTO convertToDTO(Student student) {
        return StudentDTO.builder()
                .id(student.getId())
                .firstName(student.getFirstName())
                .lastName(student.getLastName())
                .email(student.getEmail())
                .phoneNumber(student.getPhoneNumber())
                .gender(student.getGender())
                .dateOfBirth(student.getDateOfBirth())
                .department(student.getDepartment())
                .course(student.getCourse())
                .yearOfStudy(student.getYearOfStudy())
                .address(student.getAddress())
                .createdAt(student.getCreatedAt())
                .updatedAt(student.getUpdatedAt())
                .build();
    }
}
