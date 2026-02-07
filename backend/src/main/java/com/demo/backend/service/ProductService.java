package com.demo.backend.service;

import com.demo.backend.dto.ProductRequest;
import com.demo.backend.dto.ProductResponse;
import com.demo.backend.entity.Product;
import com.demo.backend.entity.ProductCategory;
import com.demo.backend.exception.ResourceNotFoundException;
import com.demo.backend.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProductService {

    private final ProductRepository productRepository;
    private final CloudinaryService cloudinaryService;

    // Public methods for users
    public List<ProductResponse> getAllActiveProducts() {
        return productRepository.findByIsActiveTrue()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public Page<ProductResponse> getAllActiveProducts(int page, int size, String sortBy) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        return productRepository.findByIsActiveTrue(pageable)
                .map(this::mapToResponse);
    }

    public ProductResponse getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));
        return mapToResponse(product);
    }

    public List<ProductResponse> getProductsByCategory(ProductCategory category) {
        return productRepository.findByCategoryAndIsActiveTrue(category)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public Page<ProductResponse> getProductsByCategory(ProductCategory category, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return productRepository.findByCategoryAndIsActiveTrue(category, pageable)
                .map(this::mapToResponse);
    }

    public Page<ProductResponse> searchProducts(String query, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return productRepository.searchProducts(query, pageable)
                .map(this::mapToResponse);
    }

    // Admin methods
    public Page<ProductResponse> getAllProducts(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return productRepository.findAll(pageable)
                .map(this::mapToResponse);
    }

    @Transactional
    public ProductResponse createProduct(ProductRequest request, MultipartFile image) {
        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .stock(request.getStock())
                .category(request.getCategory())
                .brand(request.getBrand())
                .size(request.getSize())
                .color(request.getColor())
                .material(request.getMaterial())
                .weight(request.getWeight())
                .dimensions(request.getDimensions())
                .warranty(request.getWarranty())
                .specifications(request.getSpecifications())
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .build();

        // Upload image if provided
        if (image != null && !image.isEmpty()) {
            String imageUrl = cloudinaryService.uploadProductImage(image);
            product.setImageUrl(imageUrl);
        }

        product = productRepository.save(product);
        log.info("Product created: {}", product.getId());

        return mapToResponse(product);
    }

    @Transactional
    public ProductResponse updateProduct(Long id, ProductRequest request, MultipartFile image) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));

        if (request.getName() != null) {
            product.setName(request.getName());
        }
        if (request.getDescription() != null) {
            product.setDescription(request.getDescription());
        }
        if (request.getPrice() != null) {
            product.setPrice(request.getPrice());
        }
        if (request.getStock() != null) {
            product.setStock(request.getStock());
        }
        if (request.getCategory() != null) {
            product.setCategory(request.getCategory());
        }
        if (request.getBrand() != null) {
            product.setBrand(request.getBrand());
        }
        if (request.getSize() != null) {
            product.setSize(request.getSize());
        }
        if (request.getColor() != null) {
            product.setColor(request.getColor());
        }
        if (request.getMaterial() != null) {
            product.setMaterial(request.getMaterial());
        }
        if (request.getWeight() != null) {
            product.setWeight(request.getWeight());
        }
        if (request.getDimensions() != null) {
            product.setDimensions(request.getDimensions());
        }
        if (request.getWarranty() != null) {
            product.setWarranty(request.getWarranty());
        }
        if (request.getSpecifications() != null) {
            product.setSpecifications(request.getSpecifications());
        }
        if (request.getIsActive() != null) {
            product.setIsActive(request.getIsActive());
        }

        // Update image if provided
        if (image != null && !image.isEmpty()) {
            // Delete old image
            if (product.getImageUrl() != null) {
                String publicId = cloudinaryService.extractPublicId(product.getImageUrl());
                if (publicId != null) {
                    cloudinaryService.deleteImage(publicId);
                }
            }
            String imageUrl = cloudinaryService.uploadProductImage(image);
            product.setImageUrl(imageUrl);
        }

        product = productRepository.save(product);
        log.info("Product updated: {}", product.getId());

        return mapToResponse(product);
    }

    @Transactional
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));

        // Delete image from Cloudinary
        if (product.getImageUrl() != null) {
            String publicId = cloudinaryService.extractPublicId(product.getImageUrl());
            if (publicId != null) {
                cloudinaryService.deleteImage(publicId);
            }
        }

        productRepository.delete(product);
        log.info("Product deleted: {}", id);
    }

    private ProductResponse mapToResponse(Product product) {
        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .stock(product.getStock())
                .category(product.getCategory())
                .brand(product.getBrand())
                .imageUrl(product.getImageUrl())
                .size(product.getSize())
                .color(product.getColor())
                .material(product.getMaterial())
                .weight(product.getWeight())
                .dimensions(product.getDimensions())
                .warranty(product.getWarranty())
                .specifications(product.getSpecifications())
                .isActive(product.getIsActive())
                .createdAt(product.getCreatedAt())
                .build();
    }
}
