package com.demo.backend.dto;

import com.demo.backend.entity.OrderStatus;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderResponse {
    private Long id;
    private List<OrderItemResponse> items;
    private BigDecimal totalAmount;
    private OrderStatus status;

    // Shipping details
    private String shippingName;
    private String shippingPhone;
    private String shippingAddress;
    private String shippingCity;
    private String shippingState;
    private String shippingPincode;
    private String notes;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // For admin view
    private Long userId;
    private String userEmail;
    private String userName;
}
