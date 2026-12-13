package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.dto.CartDTO;
import com.novelora.NoveloraAPI.service.CartService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class CartController {

    @Autowired
    private CartService cartService;

    @PostMapping("/addtocart")
    public CartDTO addToCart(@RequestBody CartDTO cartDTO) {

        return cartService.addToCart(cartDTO);

    }

}