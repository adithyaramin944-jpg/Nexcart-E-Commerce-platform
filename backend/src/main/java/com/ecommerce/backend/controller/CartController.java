package com.ecommerce.backend.controller;

import com.ecommerce.backend.dto.AddToCartRequest;
import com.ecommerce.backend.dto.CartItemDto;
import com.ecommerce.backend.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public ResponseEntity<List<CartItemDto>> getCartItems(Authentication authentication) {
        return ResponseEntity.ok(cartService.getCartItems(authentication.getName()));
    }

    @PostMapping("/add")
    public ResponseEntity<CartItemDto> addToCart(
            Authentication authentication,
            @RequestBody AddToCartRequest request
    ) {
        return ResponseEntity.ok(cartService.addToCart(authentication.getName(), request));
    }

    @DeleteMapping("/remove/{id}")
    public ResponseEntity<Void> removeFromCart(
            Authentication authentication,
            @PathVariable Long id
    ) {
        cartService.removeFromCart(authentication.getName(), id);
        return ResponseEntity.ok().build();
    }
}
