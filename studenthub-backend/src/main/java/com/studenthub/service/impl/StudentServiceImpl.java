package com.studenthub.service.impl;

import com.studenthub.dto.StudentDTO;
import com.studenthub.entity.Student;
import com.studenthub.exception.DuplicateEmailException;
import com.studenthub.exception.StudentNotFoundException;
import com.studenthub.mapper.StudentMapper;
import com.studenthub.repository.StudentRepository;
import com.studenthub.service.StudentService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
public class StudentServiceImpl implements StudentService {

    private static final Logger logger = LoggerFactory.getLogger(StudentServiceImpl.class);

    @Autowired
    private StudentRepository studentRepository;

    @Override
    @Transactional
    public StudentDTO createStudent(StudentDTO studentDTO) {
        String normalizedEmail = normalizeEmail(studentDTO.getEmail());
        studentDTO.setEmail(normalizedEmail);
        logger.info("Attempting to register a new student with email: {}", normalizedEmail);
        
        if (studentRepository.existsByEmail(normalizedEmail)) {
            logger.warn("Registration failed. Email {} already exists", normalizedEmail);
            throw new DuplicateEmailException("Student with this email already exists: " + normalizedEmail);
        }

        Student student = StudentMapper.toEntity(studentDTO);
        Student savedStudent = studentRepository.save(student);
        logger.info("Student successfully registered with ID: {}", savedStudent.getId());
        return StudentMapper.toDto(savedStudent);
    }

    @Override
    @Transactional(readOnly = true)
    public StudentDTO getStudentById(Long id) {
        logger.info("Fetching student details for ID: {}", id);
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> {
                    logger.warn("Fetch failed. Student ID {} not found", id);
                    return new StudentNotFoundException("Student not found with ID: " + id);
                });
        return StudentMapper.toDto(student);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<StudentDTO> getAllStudents(String search, String department, String course, Integer yearOfStudy, Pageable pageable) {
        logger.info("Querying students list with search='{}', department='{}', course='{}', yearOfStudy='{}'", 
                search, department, course, yearOfStudy);
        
        Page<Student> studentPage = studentRepository.findBySearchAndFilter(search, department, course, yearOfStudy, pageable);
        return studentPage.map(StudentMapper::toDto);
    }

    @Override
    @Transactional
    public StudentDTO updateStudent(Long id, StudentDTO studentDTO) {
        logger.info("Attempting to update student ID: {}", id);

        String normalizedEmail = normalizeEmail(studentDTO.getEmail());
        studentDTO.setEmail(normalizedEmail);
        
        Student existingStudent = studentRepository.findById(id)
                .orElseThrow(() -> {
                    logger.warn("Update failed. Student ID {} not found", id);
                    return new StudentNotFoundException("Student not found with ID: " + id);
                });

        if (studentRepository.existsByEmailAndIdNot(normalizedEmail, id)) {
            logger.warn("Update failed. Email {} already in use by another student", normalizedEmail);
            throw new DuplicateEmailException("Email already in use by another student: " + normalizedEmail);
        }

        // Update fields
        existingStudent.setFirstName(studentDTO.getFirstName());
        existingStudent.setLastName(studentDTO.getLastName());
        existingStudent.setEmail(studentDTO.getEmail());
        existingStudent.setPhoneNumber(studentDTO.getPhoneNumber());
        existingStudent.setGender(studentDTO.getGender());
        existingStudent.setDateOfBirth(studentDTO.getDateOfBirth());
        existingStudent.setDepartment(studentDTO.getDepartment());
        existingStudent.setCourse(studentDTO.getCourse());
        existingStudent.setYearOfStudy(studentDTO.getYearOfStudy());
        existingStudent.setAddress(studentDTO.getAddress());

        Student updatedStudent = studentRepository.save(existingStudent);
        logger.info("Student ID: {} successfully updated", id);
        return StudentMapper.toDto(updatedStudent);
    }

    @Override
    @Transactional
    public void deleteStudent(Long id) {
        logger.info("Attempting to delete student ID: {}", id);
        
        if (!studentRepository.existsById(id)) {
            logger.warn("Delete failed. Student ID {} not found", id);
            throw new StudentNotFoundException("Student not found with ID: " + id);
        }

        studentRepository.deleteById(id);
        logger.info("Student ID: {} successfully deleted", id);
    }

    private String normalizeEmail(String email) {
        if (email == null) {
            return null;
        }
        return email.trim().toLowerCase(Locale.ROOT);
    }

}
