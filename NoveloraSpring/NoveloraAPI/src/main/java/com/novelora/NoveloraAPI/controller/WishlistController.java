package com.novelora.NoveloraAPI.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.dto.WishlistDTO;
import com.novelora.NoveloraAPI.dto.WishlistItemDTO;
import com.novelora.NoveloraAPI.service.WishlistService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class WishlistController {

    @Autowired
    private WishlistService wishlistService;

    @PostMapping("/wishlist/add")
    public WishlistDTO addToWishlist(@RequestBody WishlistDTO dto) {
        return wishlistService.addToWishlist(dto);
    }

    @GetMapping("/wishlist/{userId}")
    public List<WishlistItemDTO> getWishlist(@PathVariable Integer userId) {
        return wishlistService.getWishlist(userId);
    }

    @PostMapping("/wishlist/remove/{wishlistId}")
    public WishlistDTO removeFromWishlistPost(@PathVariable Integer wishlistId) {
        return wishlistService.removeFromWishlist(wishlistId);
    }

    @DeleteMapping("/wishlist/remove/{wishlistId}")
    public WishlistDTO removeFromWishlistDelete(@PathVariable Integer wishlistId) {
        return wishlistService.removeFromWishlist(wishlistId);
    }
}
