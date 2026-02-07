package com.demo.backend.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderRequest {

    @NotBlank(message = "Shipping name is required")
    @Size(max = 100, message = "Name must not exceed 100 characters")
    private String shippingName;

    @NotBlank(message = "Shipping phone is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Phone must be 10 digits")
    private String shippingPhone;

    @NotBlank(message = "Shipping address is required")
    @Size(max = 500, message = "Address must not exceed 500 characters")
    private String shippingAddress;

    @NotBlank(message = "Shipping city is required")
    @Size(max = 100, message = "City must not exceed 100 characters")
    private String shippingCity;

    @NotBlank(message = "Shipping state is required")
    @Size(max = 100, message = "State must not exceed 100 characters")
    private String shippingState;

    @NotBlank(message = "Shipping pincode is required")
    @Pattern(regexp = "^[0-9]{6}$", message = "Pincode must be 6 digits")
    private String shippingPincode;

    private String notes;
}
