package com.techduolingo.tech_duolingo.controller;

import com.techduolingo.tech_duolingo.model.Course;
import com.techduolingo.tech_duolingo.repository.CourseRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin/courses")
public class AdminCourseController {

    private final CourseRepository courseRepository;

    public AdminCourseController(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @PostMapping
    public Course createCourse(@RequestBody Course course) {
        return courseRepository.save(course);
    }
}
