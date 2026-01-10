package com.techduolingo.tech_duolingo.controller;

import com.techduolingo.tech_duolingo.dto.LoginRequest;
import com.techduolingo.tech_duolingo.model.User;
import com.techduolingo.tech_duolingo.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/login")
    public User login(@RequestBody LoginRequest request) {

        User user = userService.findByName(request.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return user;
    }

    @GetMapping("/test-users")
    public List<User> testUsers() {
        return userService.getAllUsers();
    }

}
