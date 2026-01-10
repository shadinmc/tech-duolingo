package com.techduolingo.tech_duolingo.config;

import com.techduolingo.tech_duolingo.model.User;
import com.techduolingo.tech_duolingo.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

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

}
