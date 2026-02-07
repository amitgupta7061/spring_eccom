package com.demo.backend.dto;

import com.demo.backend.entity.Role;
import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserProfileDTO {
    private Long id;
    private String email;
    private String name;
    private String phone;
    private String address;
    private String city;
    private String state;
    private String pincode;
    private String profilePicUrl;
    private Role role;
    private LocalDateTime createdAt;
}
