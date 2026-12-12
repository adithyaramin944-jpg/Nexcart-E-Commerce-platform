package com.ecommerce.backend;

import com.ecommerce.backend.entity.*;
import com.ecommerce.backend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.math.BigDecimal;
import java.util.List;

@SpringBootApplication
public class BackendApplication implements WebMvcConfigurer {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Map /api/images/** to the absolute path where generated images are stored
        registry.addResourceHandler("/api/images/**")
                .addResourceLocations("file:C:/Users/Adithya/.gemini/antigravity/brain/8ad61508-7c7f-4857-9737-3edd1b1e0577/");
    }

	@Bean
	public CommandLineRunner loadData(
            CategoryRepository categoryRepository, 
            ProductRepository productRepository,
            UserRepository userRepository,
            ReviewRepository reviewRepository,
            PasswordEncoder passwordEncoder) {
		return args -> {
            try {
                System.out.println("--- START SEEDING ---");
                
                // Create mock user
                User demoUser = User.builder()
                        .username("customer")
                        .email("customer@example.com")
                        .password(passwordEncoder.encode("password"))
                        .role(Role.USER)
                        .build();
                userRepository.save(demoUser);
                System.out.println("User created: " + demoUser.getUsername());

                Category electronics = new Category(null, "Electronics", "Gadgets and devices");
                Category clothing = new Category(null, "Clothing", "Apparel and accessories");
                categoryRepository.saveAll(List.of(electronics, clothing));
                System.out.println("Categories created: 2");

                Product p1 = Product.builder()
                        .name("Wireless Headphones")
                        .description("High quality noise-canceling wireless headphones with 20-hour battery life.")
                        .price(new BigDecimal("199.99"))
                        .stockQuantity(50)
                        .category(electronics)
                        .images(List.of("http://localhost:8080/api/images/headphones_main_1778498960451.png", "http://localhost:8080/api/images/headphones_alt_1778498993073.png"))
                        .build();

                Product p2 = Product.builder()
                        .name("Smartphone Pro")
                        .description("Latest generation smartphone with an advanced camera system and stunning OLED display.")
                        .price(new BigDecimal("999.00"))
                        .stockQuantity(20)
                        .category(electronics)
                        .images(List.of("http://localhost:8080/api/images/smartphone_main_1778499007542.png", "http://localhost:8080/api/images/smartphone_alt_1778499022812.png"))
                        .build();

                Product p3 = Product.builder()
                        .name("Cotton T-Shirt")
                        .description("Comfortable 100% cotton casual t-shirt for everyday wear. Breathable and soft fabric.")
                        .price(new BigDecimal("19.99"))
                        .stockQuantity(100)
                        .category(clothing)
                        .images(List.of("http://localhost:8080/api/images/tshirt_main_1778499037227.png", "http://localhost:8080/api/images/tshirt_alt_1778499051190.png"))
                        .build();

                Product p4 = Product.builder()
                        .name("Running Shoes")
                        .description("Lightweight athletic shoes for running, jogging, and training. Ergonomic design for maximum comfort.")
                        .price(new BigDecimal("89.50"))
                        .stockQuantity(30)
                        .category(clothing)
                        .images(List.of("http://localhost:8080/api/images/shoes_main_1778499077947.png", "http://localhost:8080/api/images/shoes_alt_1778499094872.png"))
                        .build();
                        
                Product p5 = Product.builder()
                        .name("Mechanical Keyboard")
                        .description("RGB mechanical keyboard with tactile switches and customizable lighting profiles.")
                        .price(new BigDecimal("120.00"))
                        .stockQuantity(15)
                        .category(electronics)
                        .images(List.of("http://localhost:8080/api/images/keyboard_main_1778499109330.png", "http://localhost:8080/api/images/keyboard_alt_1778499128490.png"))
                        .build();

                productRepository.saveAll(List.of(p1, p2, p3, p4, p5));
                System.out.println("Products saved: " + productRepository.count());

                // Add Mock Reviews
                Review r1 = Review.builder().product(p1).user(demoUser).rating(5).comment("Best headphones I've ever owned! The sound is crisp.").build();
                Review r2 = Review.builder().product(p1).user(demoUser).rating(3).comment("Good sound but a bit tight on my head.").build();
                Review r3 = Review.builder().product(p2).user(demoUser).rating(5).comment("The camera is unbelievable. Worth every penny.").build();
                Review r4 = Review.builder().product(p3).user(demoUser).rating(2).comment("Shrunk after first wash. Disappointed.").build();
                Review r5 = Review.builder().product(p4).user(demoUser).rating(4).comment("Great for daily runs, very lightweight.").build();
                
                reviewRepository.saveAll(List.of(r1, r2, r3, r4, r5));
                
                System.out.println("--- SEEDING COMPLETE ---");
                System.out.println("Final Product Count: " + productRepository.count());
            } catch (Exception e) {
                System.err.println("Failed to seed data: " + e.getMessage());
                e.printStackTrace();
            }
		};
	}
}
