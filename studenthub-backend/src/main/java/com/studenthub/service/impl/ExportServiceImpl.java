package com.studenthub.service.impl;

import com.lowagie.text.*;
import com.lowagie.text.Font;
import com.lowagie.text.pdf.*;
import com.studenthub.entity.Student;
import com.studenthub.repository.StudentRepository;
import com.studenthub.service.ExportService;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.awt.Color;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class ExportServiceImpl implements ExportService {

    private static final Logger logger = LoggerFactory.getLogger(ExportServiceImpl.class);

    @Autowired
    private StudentRepository studentRepository;

    private static final String[] HEADER_COLS = {
            "ID", "First Name", "Last Name", "Email", "Phone Number", 
            "Gender", "Department", "Course", "Year of Study", "Date of Birth"
    };

    @Override
    @Transactional(readOnly = true)
    public ByteArrayInputStream exportStudentsToExcel() {
        logger.info("Starting student list export to Excel workbook");
        List<Student> students = studentRepository.findAll();

        try (Workbook workbook = new XSSFWorkbook(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Sheet sheet = workbook.createSheet("Students");

            // Header Style
            org.apache.poi.ss.usermodel.Font headerFont = workbook.createFont();
            headerFont.setBold(true);
            headerFont.setColor(IndexedColors.WHITE.getIndex());

            CellStyle headerCellStyle = workbook.createCellStyle();
            headerCellStyle.setFont(headerFont);
            headerCellStyle.setFillForegroundColor(IndexedColors.DARK_BLUE.getIndex());
            headerCellStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);
            headerCellStyle.setAlignment(HorizontalAlignment.CENTER);

            // Row for headers
            Row headerRow = sheet.createRow(0);
            for (int i = 0; i < HEADER_COLS.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(HEADER_COLS[i]);
                cell.setCellStyle(headerCellStyle);
            }

            // Fill details
            int rowIdx = 1;
            DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
            for (Student student : students) {
                Row row = sheet.createRow(rowIdx++);

                row.createCell(0).setCellValue(student.getId());
                row.createCell(1).setCellValue(student.getFirstName());
                row.createCell(2).setCellValue(student.getLastName());
                row.createCell(3).setCellValue(student.getEmail());
                row.createCell(4).setCellValue(student.getPhoneNumber() != null ? student.getPhoneNumber() : "");
                row.createCell(5).setCellValue(student.getGender() != null ? student.getGender() : "");
                row.createCell(6).setCellValue(student.getDepartment());
                row.createCell(7).setCellValue(student.getCourse());
                row.createCell(8).setCellValue(student.getYearOfStudy() != null ? student.getYearOfStudy() : 0);
                row.createCell(9).setCellValue(student.getDateOfBirth() != null ? student.getDateOfBirth().format(dateFormatter) : "");
            }

            // Auto-resize columns
            for (int i = 0; i < HEADER_COLS.length; i++) {
                sheet.autoSizeColumn(i);
            }

            workbook.write(out);
            logger.info("Excel workbook exported successfully, size: {} bytes", out.size());
            return new ByteArrayInputStream(out.toByteArray());
        } catch (IOException e) {
            logger.error("Failed to generate Excel export file", e);
            throw new RuntimeException("Excel export generation failed", e);
        }
    }

    @Override
    @Transactional(readOnly = true)
    public ByteArrayInputStream exportStudentsToPdf() {
        logger.info("Starting student list export to PDF document");
        List<Student> students = studentRepository.findAll();

        Document document = new Document(PageSize.A4.rotate(), 36, 36, 54, 36);
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        try {
            PdfWriter.getInstance(document, out);
            document.open();

            // Document Title
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18, Color.DARK_GRAY);
            Paragraph title = new Paragraph("StudentHub - Registered Student Directory", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            title.setSpacingAfter(20);
            document.add(title);

            // Table setup
            PdfPTable table = new PdfPTable(HEADER_COLS.length);
            table.setWidthPercentage(100);
            table.setSpacingBefore(10f);
            table.setSpacingAfter(10f);

            // Set column widths
            float[] columnWidths = {2f, 4f, 4f, 7f, 4f, 3f, 5f, 5f, 2f, 4f};
            table.setWidths(columnWidths);

            // Header Font & Style
            Font headerFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9, Color.WHITE);
            Color headerBg = new Color(0, 51, 102);

            for (String colHeader : HEADER_COLS) {
                PdfPCell cell = new PdfPCell(new Phrase(colHeader, headerFont));
                cell.setBackgroundColor(headerBg);
                cell.setHorizontalAlignment(Element.ALIGN_CENTER);
                cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
                cell.setPadding(6);
                table.addCell(cell);
            }

            // Cell Font
            Font cellFont = FontFactory.getFont(FontFactory.HELVETICA, 8, Color.BLACK);
            DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

            for (Student student : students) {
                table.addCell(new PdfPCell(new Phrase(student.getId().toString(), cellFont)));
                table.addCell(new PdfPCell(new Phrase(student.getFirstName(), cellFont)));
                table.addCell(new PdfPCell(new Phrase(student.getLastName(), cellFont)));
                table.addCell(new PdfPCell(new Phrase(student.getEmail(), cellFont)));
                table.addCell(new PdfPCell(new Phrase(student.getPhoneNumber() != null ? student.getPhoneNumber() : "", cellFont)));
                table.addCell(new PdfPCell(new Phrase(student.getGender() != null ? student.getGender() : "", cellFont)));
                table.addCell(new PdfPCell(new Phrase(student.getDepartment(), cellFont)));
                table.addCell(new PdfPCell(new Phrase(student.getCourse(), cellFont)));
                table.addCell(new PdfPCell(new Phrase(student.getYearOfStudy() != null ? student.getYearOfStudy().toString() : "0", cellFont)));
                table.addCell(new PdfPCell(new Phrase(student.getDateOfBirth() != null ? student.getDateOfBirth().format(dateFormatter) : "", cellFont)));
            }

            document.add(table);
            document.close();
            logger.info("PDF document exported successfully, size: {} bytes", out.size());
            return new ByteArrayInputStream(out.toByteArray());
        } catch (DocumentException e) {
            logger.error("Failed to generate PDF document", e);
            throw new RuntimeException("PDF export generation failed", e);
        }
    }
}
