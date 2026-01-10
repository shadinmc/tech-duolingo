package com.techduolingo.tech_duolingo.config;

import com.techduolingo.tech_duolingo.model.Course;
import com.techduolingo.tech_duolingo.model.Question;
import com.techduolingo.tech_duolingo.model.User;
import com.techduolingo.tech_duolingo.repository.CourseRepository;
import com.techduolingo.tech_duolingo.repository.QuestionRepository;
import com.techduolingo.tech_duolingo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedUsers(UserRepository userRepository) {
        return args -> {

            if (userRepository.findByName("admin").isEmpty()) {
                User admin = new User();
                admin.setName("admin");
                admin.setPassword("admin123");
                admin.setRole("ADMIN");
                admin.setScore(0);
                admin.setProgress(0);
                admin.setCourseId(null);
                userRepository.save(admin);
            }

            if (userRepository.findByName("user1").isEmpty()) {
                User user = new User();
                user.setName("user1");
                user.setPassword("user123");
                user.setRole("USER");
                user.setScore(0);
                user.setProgress(0);
                user.setCourseId(null);
                userRepository.save(user);
            }

            System.out.println("✅ Users seeding completed");
        };
    }
    @Autowired
    private CourseRepository courseRepository;

    @Bean
    CommandLineRunner seedCourses() {
        return args -> {

            if (courseRepository.count() == 0) {

                Course c1 = new Course();
                c1.setCourseName("Backend Fundamentals");
                c1.setDescription("APIs, Databases, Authentication");

                Course c2 = new Course();
                c2.setCourseName("Java Basics");
                c2.setDescription("OOP, Collections, JVM");

                Course c3 = new Course();
                c3.setCourseName("Web Development");
                c3.setDescription("HTML, CSS, React");

                courseRepository.save(c1);
                courseRepository.save(c2);
                courseRepository.save(c3);

                System.out.println("✅ Courses seeded");
            }
        };
    }

    @Autowired
    private QuestionRepository questionRepository;

    @Bean
    CommandLineRunner seedQuestions() {
        return args -> {

            if (questionRepository.count() == 0) {

                Question q1 = new Question();
                q1.setCourseId("Backend_Fundamentals");
                q1.setQuestionText("What does API stand for?");
                q1.setOptions(List.of("Application Programming Interface", "Advanced Program Interface", "App Process Integration", "None"));
                q1.setCorrectAnswer("Application Programming Interface");

                questionRepository.save(q1);

                System.out.println("✅ Questions seeded");
            }
        };
    }



}
