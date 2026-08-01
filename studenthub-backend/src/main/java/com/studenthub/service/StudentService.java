package com.studenthub.service;

import com.studenthub.dto.StudentDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface StudentService {
    StudentDTO createStudent(StudentDTO studentDTO);
    StudentDTO getStudentById(Long id);
    Page<StudentDTO> getAllStudents(String search, String department, String course, Integer yearOfStudy, Pageable pageable);
    StudentDTO updateStudent(Long id, StudentDTO studentDTO);
    void deleteStudent(Long id);
}
