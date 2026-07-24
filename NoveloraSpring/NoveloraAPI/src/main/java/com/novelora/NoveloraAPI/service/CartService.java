package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.CartDTO;
import com.novelora.NoveloraAPI.repository.CartRepository;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    public CartDTO addToCart(CartDTO cartDTO) {

        return cartRepository.addToCart(cartDTO);

    }

}