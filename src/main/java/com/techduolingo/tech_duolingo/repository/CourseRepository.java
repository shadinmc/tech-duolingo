package com.techduolingo.tech_duolingo.repository;

import com.techduolingo.tech_duolingo.model.Course;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface CourseRepository extends MongoRepository<Course, String> {
}