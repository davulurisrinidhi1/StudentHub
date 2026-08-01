package com.studenthub.mapper;

import com.studenthub.dto.StudentDTO;
import com.studenthub.entity.Student;

public final class StudentMapper {

    private StudentMapper() {
    }

    public static StudentDTO toDto(Student student) {
        if (student == null) {
            return null;
        }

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

    public static Student toEntity(StudentDTO dto) {
        if (dto == null) {
            return null;
        }

        return Student.builder()
                .id(dto.getId())
                .firstName(dto.getFirstName())
                .lastName(dto.getLastName())
                .email(dto.getEmail())
                .phoneNumber(dto.getPhoneNumber())
                .gender(dto.getGender())
                .dateOfBirth(dto.getDateOfBirth())
                .department(dto.getDepartment())
                .course(dto.getCourse())
                .yearOfStudy(dto.getYearOfStudy())
                .address(dto.getAddress())
                .build();
    }
}
