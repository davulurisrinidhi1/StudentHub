package com.studenthub.controller;

import com.studenthub.dto.ApiResponse;
import com.studenthub.dto.DashboardStatsDTO;
import com.studenthub.dto.StudentDTO;
import com.studenthub.service.DashboardService;
import com.studenthub.service.ExportService;
import com.studenthub.service.StudentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.io.InputStreamResource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.io.ByteArrayInputStream;

@RestController
@RequestMapping("/api/students")
@RequiredArgsConstructor
@Tag(name = "Student Management Module", description = "Endpoints for student CRUD, filters, metrics, and document exporting")
@SecurityRequirement(name = "Bearer Authentication")
@PreAuthorize("hasRole('ADMIN')")
public class StudentController {

    private static final Logger logger = LoggerFactory.getLogger(StudentController.class);

    private final StudentService studentService;
    private final ExportService exportService;
    private final DashboardService dashboardService;

    @PostMapping
    @Operation(summary = "Register New Student", description = "Creates a new student record in the database. Requires unique email.")
    public ResponseEntity<ApiResponse<StudentDTO>> createStudent(@Valid @RequestBody StudentDTO studentDTO) {
        logger.info("REST request to register student: {} {}", studentDTO.getFirstName(), studentDTO.getLastName());
        StudentDTO created = studentService.createStudent(studentDTO);
        return new ResponseEntity<>(ApiResponse.success(created, "Student registered successfully"), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Retrieve Student Profile", description = "Fetch complete details of a student by their ID.")
    public ResponseEntity<ApiResponse<StudentDTO>> getStudentById(@PathVariable Long id) {
        logger.info("REST request to fetch student ID: {}", id);
        StudentDTO student = studentService.getStudentById(id);
        return ResponseEntity.ok(ApiResponse.success(student, "Student profile retrieved successfully"));
    }

    @GetMapping
    @Operation(summary = "Query Students Directory", description = "Queries students directory supporting search terms, filters, sorting, and pagination.")
    public ResponseEntity<ApiResponse<Page<StudentDTO>>> getAllStudents(
            @RequestParam(value = "search", required = false) String search,
            @RequestParam(value = "department", required = false) String department,
            @RequestParam(value = "course", required = false) String course,
            @RequestParam(value = "yearOfStudy", required = false) Integer yearOfStudy,
            @RequestParam(value = "page", defaultValue = "0") int page,
            @RequestParam(value = "size", defaultValue = "10") int size,
            @RequestParam(value = "sortBy", defaultValue = "id") String sortBy,
            @RequestParam(value = "sortDir", defaultValue = "asc") String sortDir
    ) {
        logger.info("REST request to query students: page={}, size={}, sortBy={}, sortDir={}", page, size, sortBy, sortDir);
        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.DESC.name()) ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        Page<StudentDTO> studentsPage = studentService.getAllStudents(search, department, course, yearOfStudy, pageable);
        return ResponseEntity.ok(ApiResponse.success(studentsPage, "Students directory retrieved successfully"));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update Student Record", description = "Updates details of an existing student. Checks and prevents email conflicts.")
    public ResponseEntity<ApiResponse<StudentDTO>> updateStudent(@PathVariable Long id, @Valid @RequestBody StudentDTO studentDTO) {
        logger.info("REST request to update student ID: {}", id);
        StudentDTO updated = studentService.updateStudent(id, studentDTO);
        return ResponseEntity.ok(ApiResponse.success(updated, "Student profile updated successfully"));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Remove Student Record", description = "Deletes a student record permanently from the database.")
    public ResponseEntity<ApiResponse<Void>> deleteStudent(@PathVariable Long id) {
        logger.info("REST request to delete student ID: {}", id);
        studentService.deleteStudent(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Student profile deleted successfully"));
    }

    @GetMapping("/stats")
    @Operation(summary = "Get Dashboard Analytics", description = "Aggregates registration metrics, department distributions, and recent signups.")
    public ResponseEntity<ApiResponse<DashboardStatsDTO>> getDashboardStats() {
        logger.info("REST request to fetch dashboard statistics");
        DashboardStatsDTO stats = dashboardService.getDashboardStats();
        return ResponseEntity.ok(ApiResponse.success(stats, "Dashboard statistics retrieved successfully"));
    }

    @GetMapping("/export/excel")
    @Operation(summary = "Export Directory to Excel", description = "Compiles and downloads a spreadsheet (XLSX) containing all student records.")
    public ResponseEntity<InputStreamResource> exportExcel() {
        logger.info("REST request to export student list to Excel");
        ByteArrayInputStream stream = exportService.exportStudentsToExcel();
        HttpHeaders headers = new HttpHeaders();
        headers.add("Content-Disposition", "attachment; filename=students_directory.xlsx");

        return ResponseEntity.ok()
                .headers(headers)
                .contentType(MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
                .body(new InputStreamResource(stream));
    }

    @GetMapping("/export/pdf")
    @Operation(summary = "Export Directory to PDF", description = "Generates and opens a landscape PDF containing all student records.")
    public ResponseEntity<InputStreamResource> exportPdf() {
        logger.info("REST request to export student list to PDF");
        ByteArrayInputStream stream = exportService.exportStudentsToPdf();
        HttpHeaders headers = new HttpHeaders();
        headers.add("Content-Disposition", "inline; filename=students_directory.pdf");

        return ResponseEntity.ok()
                .headers(headers)
                .contentType(MediaType.APPLICATION_PDF)
                .body(new InputStreamResource(stream));
    }
}
