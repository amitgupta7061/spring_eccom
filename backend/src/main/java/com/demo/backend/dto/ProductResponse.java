package com.demo.backend.dto;

import com.demo.backend.entity.ProductCategory;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductResponse {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stock;
    private ProductCategory category;
    private String brand;
    private String imageUrl;

    // Clothing fields
    private String size;
    private String color;
    private String material;

    // General fields
    private String weight;
    private String dimensions;

    // Electronics fields
    private String warranty;
    private String specifications;

    private Boolean isActive;
    private LocalDateTime createdAt;
}
