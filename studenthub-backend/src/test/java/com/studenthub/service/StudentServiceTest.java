package com.studenthub.service;

import com.studenthub.dto.StudentDTO;
import com.studenthub.entity.Student;
import com.studenthub.exception.DuplicateEmailException;
import com.studenthub.exception.StudentNotFoundException;
import com.studenthub.repository.StudentRepository;
import com.studenthub.service.impl.StudentServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.time.LocalDate;
import java.util.Collections;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentServiceImpl studentService;

    private Student student;
    private StudentDTO studentDTO;

    @BeforeEach
    public void setup() {
        student = Student.builder()
                .id(1L)
                .firstName("John")
                .lastName("Doe")
                .email("john.doe@example.com")
                .phoneNumber("+1555123456")
                .gender("Male")
                .dateOfBirth(LocalDate.of(2000, 1, 1))
                .department("Computer Science")
                .course("Software Engineering")
                .yearOfStudy(3)
                .address("123 Street, City")
                .build();

        studentDTO = StudentDTO.builder()
                .id(1L)
                .firstName("John")
                .lastName("Doe")
                .email("john.doe@example.com")
                .phoneNumber("+1555123456")
                .gender("Male")
                .dateOfBirth(LocalDate.of(2000, 1, 1))
                .department("Computer Science")
                .course("Software Engineering")
                .yearOfStudy(3)
                .address("123 Street, City")
                .build();
    }

    @Test
    public void createStudent_Success() {
        when(studentRepository.existsByEmail(studentDTO.getEmail())).thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenReturn(student);

        StudentDTO result = studentService.createStudent(studentDTO);

        assertNotNull(result);
        assertEquals(student.getId(), result.getId());
        assertEquals(student.getEmail(), result.getEmail());
        verify(studentRepository, times(1)).save(any(Student.class));
    }

    @Test
    public void createStudent_DuplicateEmail_ThrowsException() {
        when(studentRepository.existsByEmail(studentDTO.getEmail())).thenReturn(true);

        assertThrows(DuplicateEmailException.class, () -> {
            studentService.createStudent(studentDTO);
        });

        verify(studentRepository, never()).save(any(Student.class));
    }

    @Test
    public void createStudent_NormalizesEmailToLowercase() {
        StudentDTO mixedCaseStudent = StudentDTO.builder()
                .firstName("Jane")
                .lastName("Doe")
                .email("Jane.Doe@Example.COM")
                .phoneNumber("+1555123456")
                .gender("Female")
                .dateOfBirth(LocalDate.of(2001, 2, 3))
                .department("Computer Science")
                .course("Software Engineering")
                .yearOfStudy(2)
                .address("456 Street")
                .build();

        when(studentRepository.existsByEmail("jane.doe@example.com")).thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenAnswer(invocation -> {
            Student savedStudent = invocation.getArgument(0);
            savedStudent.setId(2L);
            return savedStudent;
        });

        StudentDTO result = studentService.createStudent(mixedCaseStudent);

        assertNotNull(result);
        assertEquals("jane.doe@example.com", result.getEmail());
        verify(studentRepository).existsByEmail("jane.doe@example.com");
    }

    @Test
    public void getStudentById_Success() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));

        StudentDTO result = studentService.getStudentById(1L);

        assertNotNull(result);
        assertEquals(student.getId(), result.getId());
        assertEquals(student.getFirstName(), result.getFirstName());
    }

    @Test
    public void getStudentById_NotFound_ThrowsException() {
        when(studentRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(StudentNotFoundException.class, () -> {
            studentService.getStudentById(1L);
        });
    }

    @Test
    public void getAllStudents_Success() {
        Pageable pageable = PageRequest.of(0, 10);
        Page<Student> page = new PageImpl<>(Collections.singletonList(student));
        when(studentRepository.findBySearchAndFilter("John", "Computer Science", "Software Engineering", 3, pageable))
                .thenReturn(page);

        Page<StudentDTO> result = studentService.getAllStudents("John", "Computer Science", "Software Engineering", 3, pageable);

        assertNotNull(result);
        assertEquals(1, result.getTotalElements());
        assertEquals("John", result.getContent().get(0).getFirstName());
    }

    @Test
    public void updateStudent_Success() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));
        when(studentRepository.existsByEmailAndIdNot(studentDTO.getEmail(), 1L)).thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenReturn(student);

        StudentDTO result = studentService.updateStudent(1L, studentDTO);

        assertNotNull(result);
        assertEquals(student.getId(), result.getId());
        verify(studentRepository, times(1)).save(any(Student.class));
    }

    @Test
    public void deleteStudent_Success() {
        when(studentRepository.existsById(1L)).thenReturn(true);
        doNothing().when(studentRepository).deleteById(1L);

        studentService.deleteStudent(1L);

        verify(studentRepository, times(1)).deleteById(1L);
    }

    @Test
    public void deleteStudent_NotFound_ThrowsException() {
        when(studentRepository.existsById(1L)).thenReturn(false);

        assertThrows(StudentNotFoundException.class, () -> {
            studentService.deleteStudent(1L);
        });

        verify(studentRepository, never()).deleteById(anyLong());
    }
}
