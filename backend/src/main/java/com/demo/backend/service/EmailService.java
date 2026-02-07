package com.demo.backend.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendOtpEmail(String to, String otp) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject("Email Verification OTP - E-Commerce");
            message.setText(
                    "Hello,\n\n" +
                            "Your OTP for email verification is: " + otp + "\n\n" +
                            "This OTP will expire in 10 minutes.\n\n" +
                            "If you didn't request this, please ignore this email.\n\n" +
                            "Best regards,\n" +
                            "E-Commerce Team");

            mailSender.send(message);
            log.info("OTP email sent successfully to: {}", to);
        } catch (Exception e) {
            log.error("Failed to send OTP email to: {}", to, e);
            throw new RuntimeException("Failed to send OTP email");
        }
    }

    public void sendWelcomeEmail(String to, String name) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject("Welcome to E-Commerce!");
            message.setText(
                    "Hello " + name + ",\n\n" +
                            "Welcome to E-Commerce! Your email has been verified successfully.\n\n" +
                            "You can now login and start shopping.\n\n" +
                            "Best regards,\n" +
                            "E-Commerce Team");

            mailSender.send(message);
            log.info("Welcome email sent successfully to: {}", to);
        } catch (Exception e) {
            log.error("Failed to send welcome email to: {}", to, e);
        }
    }

    public void sendOrderConfirmationEmail(String to, String name, Long orderId) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject("Order Confirmation #" + orderId + " - E-Commerce");
            message.setText(
                    "Hello " + name + ",\n\n" +
                            "Thank you for your order!\n\n" +
                            "Your order #" + orderId + " has been placed successfully.\n\n" +
                            "You can track your order status in your account.\n\n" +
                            "Best regards,\n" +
                            "E-Commerce Team");

            mailSender.send(message);
            log.info("Order confirmation email sent successfully to: {}", to);
        } catch (Exception e) {
            log.error("Failed to send order confirmation email to: {}", to, e);
        }
    }
}
