package com.novelora.NoveloraAPI.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.WishlistDTO;
import com.novelora.NoveloraAPI.dto.WishlistItemDTO;
import com.novelora.NoveloraAPI.repository.WishlistRepository;

@Service
public class WishlistService {

    @Autowired
    private WishlistRepository wishlistRepository;

    public WishlistDTO addToWishlist(WishlistDTO dto) {
        return wishlistRepository.addToWishlist(dto);
    }

    public List<WishlistItemDTO> getWishlist(Integer userId) {
        return wishlistRepository.getWishlist(userId);
    }

    public WishlistDTO removeFromWishlist(Integer wishlistId) {
        return wishlistRepository.removeFromWishlist(wishlistId);
    }
}
