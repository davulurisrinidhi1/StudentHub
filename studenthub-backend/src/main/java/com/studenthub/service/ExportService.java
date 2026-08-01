package com.studenthub.service;

import java.io.ByteArrayInputStream;

public interface ExportService {
    ByteArrayInputStream exportStudentsToExcel();
    ByteArrayInputStream exportStudentsToPdf();
}
