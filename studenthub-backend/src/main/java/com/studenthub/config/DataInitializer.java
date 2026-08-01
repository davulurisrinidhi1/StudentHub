package com.studenthub.config;

import com.studenthub.entity.Student;
import com.studenthub.entity.User;
import com.studenthub.repository.StudentRepository;
import com.studenthub.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataInitializer.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        logger.info("Initializing system startup database check...");

        // 1. Seed Admin User if not present
        if (!userRepository.existsByEmail("admin@studenthub.com")) {
            logger.info("Admin user not found. Seeding default administrator: admin@studenthub.com");
            User admin = User.builder()
                    .email("admin@studenthub.com")
                    .password(passwordEncoder.encode("admin123"))
                    .firstName("System")
                    .lastName("Administrator")
                    .role("ADMIN")
                    .build();
            userRepository.save(admin);
            logger.info("Default admin user successfully seeded.");
        } else {
            logger.info("Admin user already exists. Skipping admin seeding.");
        }

        // 2. Seed Students if not present
        if (studentRepository.count() == 0) {
            logger.info("No student records found. Seeding sample students directory...");

            List<Student> sampleStudents = Arrays.asList(
                    Student.builder()
                            .firstName("Alice")
                            .lastName("Smith")
                            .email("alice.smith@studenthub.com")
                            .phoneNumber("+1555019011")
                            .gender("Female")
                            .dateOfBirth(LocalDate.of(2003, 4, 15))
                            .department("Computer Science")
                            .course("Web Development")
                            .yearOfStudy(3)
                            .address("123 Maple St, Seattle, WA")
                            .build(),
                    Student.builder()
                            .firstName("Bob")
                            .lastName("Johnson")
                            .email("bob.johnson@studenthub.com")
                            .phoneNumber("+1555019012")
                            .gender("Male")
                            .dateOfBirth(LocalDate.of(2002, 8, 22))
                            .department("Computer Science")
                            .course("Machine Learning")
                            .yearOfStudy(4)
                            .address("456 Oak Ave, Boston, MA")
                            .build(),
                    Student.builder()
                            .firstName("Charlie")
                            .lastName("Brown")
                            .email("charlie.brown@studenthub.com")
                            .phoneNumber("+1555019013")
                            .gender("Male")
                            .dateOfBirth(LocalDate.of(2004, 11, 30))
                            .department("Electrical Engineering")
                            .course("Power Systems")
                            .yearOfStudy(2)
                            .address("789 Pine Rd, Chicago, IL")
                            .build(),
                    Student.builder()
                            .firstName("Diana")
                            .lastName("Prince")
                            .email("diana.prince@studenthub.com")
                            .phoneNumber("+1555019014")
                            .gender("Female")
                            .dateOfBirth(LocalDate.of(2003, 1, 9))
                            .department("Mechanical Engineering")
                            .course("Thermodynamics")
                            .yearOfStudy(3)
                            .address("101 Amazon Way, Los Angeles, CA")
                            .build(),
                    Student.builder()
                            .firstName("Evan")
                            .lastName("Wright")
                            .email("evan.wright@studenthub.com")
                            .phoneNumber("+1555019015")
                            .gender("Male")
                            .dateOfBirth(LocalDate.of(2001, 6, 18))
                            .department("Business Administration")
                            .course("Financial Accounting")
                            .yearOfStudy(4)
                            .address("202 Commerce Blvd, New York, NY")
                            .build(),
                    Student.builder()
                            .firstName("Fiona")
                            .lastName("Gallagher")
                            .email("fiona.g@studenthub.com")
                            .phoneNumber("+1555019016")
                            .gender("Female")
                            .dateOfBirth(LocalDate.of(2004, 9, 5))
                            .department("Business Administration")
                            .course("Marketing Strategy")
                            .yearOfStudy(2)
                            .address("303 Southside Ave, Chicago, IL")
                            .build(),
                    Student.builder()
                            .firstName("George")
                            .lastName("Harris")
                            .email("george.harris@studenthub.com")
                            .phoneNumber("+1555019017")
                            .gender("Male")
                            .dateOfBirth(LocalDate.of(2003, 12, 12))
                            .department("Data Science")
                            .course("Machine Learning")
                            .yearOfStudy(3)
                            .address("404 Silicon Way, San Jose, CA")
                            .build(),
                    Student.builder()
                            .firstName("Hannah")
                            .lastName("Abbott")
                            .email("hannah.abbott@studenthub.com")
                            .phoneNumber("+1555019018")
                            .gender("Female")
                            .dateOfBirth(LocalDate.of(2005, 3, 27))
                            .department("Data Science")
                            .course("Data Visualization")
                            .yearOfStudy(1)
                            .address("505 Hufflepuff Ln, Portland, OR")
                            .build(),
                    Student.builder()
                            .firstName("Ian")
                            .lastName("Malcolm")
                            .email("ian.chaos@studenthub.com")
                            .phoneNumber("+1555019019")
                            .gender("Male")
                            .dateOfBirth(LocalDate.of(2002, 5, 14))
                            .department("Electrical Engineering")
                            .course("Control Systems")
                            .yearOfStudy(4)
                            .address("606 Jurassic Park, Austin, TX")
                            .build(),
                    Student.builder()
                            .firstName("Julia")
                            .lastName("Roberts")
                            .email("julia.roberts@studenthub.com")
                            .phoneNumber("+1555019020")
                            .gender("Female")
                            .dateOfBirth(LocalDate.of(2004, 7, 20))
                            .department("Mechanical Engineering")
                            .course("Fluid Mechanics")
                            .yearOfStudy(2)
                            .address("707 Hollywood Blvd, Atlanta, GA")
                            .build()
            );

            studentRepository.saveAll(sampleStudents);
            logger.info("Sample students directory successfully seeded with {} entries.", sampleStudents.size());
        } else {
            logger.info("Student table is not empty. Skipping student seeding.");
        }
    }
}
