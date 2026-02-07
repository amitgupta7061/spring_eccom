package com.demo.backend.service;

import com.demo.backend.dto.*;
import com.demo.backend.entity.Role;
import com.demo.backend.entity.User;
import com.demo.backend.exception.AuthenticationException;
import com.demo.backend.exception.BadRequestException;
import com.demo.backend.repository.UserRepository;
import com.demo.backend.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final OtpService otpService;
    private final EmailService emailService;

    @Transactional
    public ApiResponse<Void> signup(SignupRequest request) {
        // Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already registered");
        }

        // Create new user (unverified)
        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .name(request.getName())
                .role(Role.USER)
                .emailVerified(false)
                .build();

        userRepository.save(user);

        // Generate and send OTP
        otpService.generateAndSendOtp(request.getEmail());

        log.info("User registered successfully: {}", request.getEmail());

        return ApiResponse.success("Registration successful. Please verify your email with the OTP sent.");
    }

    @Transactional
    public ApiResponse<Void> verifyOtp(OtpVerifyRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("User not found"));

        if (user.getEmailVerified()) {
            throw new BadRequestException("Email already verified");
        }

        // Verify OTP
        otpService.verifyOtp(request.getEmail(), request.getOtp());

        // Mark email as verified
        user.setEmailVerified(true);
        userRepository.save(user);

        // Send welcome email
        emailService.sendWelcomeEmail(user.getEmail(), user.getName());

        log.info("Email verified successfully for: {}", request.getEmail());

        return ApiResponse.success("Email verified successfully. You can now login.");
    }

    @Transactional
    public ApiResponse<Void> resendOtp(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new BadRequestException("User not found"));

        if (user.getEmailVerified()) {
            throw new BadRequestException("Email already verified");
        }

        otpService.generateAndSendOtp(email);

        return ApiResponse.success("OTP resent successfully");
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new AuthenticationException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new AuthenticationException("Invalid email or password");
        }

        if (!user.getEmailVerified()) {
            throw new AuthenticationException("Please verify your email before logging in");
        }

        // Generate JWT token
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());

        log.info("User logged in successfully: {}", request.getEmail());

        return AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .name(user.getName())
                .role(user.getRole())
                .message("Login successful")
                .build();
    }
}
