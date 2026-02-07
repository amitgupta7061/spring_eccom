package com.demo.backend.service;

import com.demo.backend.dto.UpdateProfileRequest;
import com.demo.backend.dto.UserProfileDTO;
import com.demo.backend.entity.User;
import com.demo.backend.exception.ResourceNotFoundException;
import com.demo.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserService {

    private final UserRepository userRepository;
    private final CloudinaryService cloudinaryService;

    public UserProfileDTO getProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        return mapToProfileDTO(user);
    }

    @Transactional
    public UserProfileDTO updateProfile(String email, UpdateProfileRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        if (request.getName() != null) {
            user.setName(request.getName());
        }
        if (request.getPhone() != null) {
            user.setPhone(request.getPhone());
        }
        if (request.getAddress() != null) {
            user.setAddress(request.getAddress());
        }
        if (request.getCity() != null) {
            user.setCity(request.getCity());
        }
        if (request.getState() != null) {
            user.setState(request.getState());
        }
        if (request.getPincode() != null) {
            user.setPincode(request.getPincode());
        }

        user = userRepository.save(user);
        log.info("Profile updated for user: {}", email);

        return mapToProfileDTO(user);
    }

    @Transactional
    public UserProfileDTO uploadProfilePicture(String email, MultipartFile file) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        // Delete old profile picture if exists
        if (user.getProfilePicUrl() != null) {
            String publicId = cloudinaryService.extractPublicId(user.getProfilePicUrl());
            if (publicId != null) {
                cloudinaryService.deleteImage(publicId);
            }
        }

        // Upload new profile picture
        String imageUrl = cloudinaryService.uploadProfilePicture(file);
        user.setProfilePicUrl(imageUrl);

        user = userRepository.save(user);
        log.info("Profile picture updated for user: {}", email);

        return mapToProfileDTO(user);
    }

    private UserProfileDTO mapToProfileDTO(User user) {
        return UserProfileDTO.builder()
                .id(user.getId())
                .email(user.getEmail())
                .name(user.getName())
                .phone(user.getPhone())
                .address(user.getAddress())
                .city(user.getCity())
                .state(user.getState())
                .pincode(user.getPincode())
                .profilePicUrl(user.getProfilePicUrl())
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
