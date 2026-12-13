package com.novelora.NoveloraAPI.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.dto.CartItemDTO;
import com.novelora.NoveloraAPI.service.GetCartService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class GetCartController {

    @Autowired
    private GetCartService getCartService;

    @GetMapping("/cart/{userId}")
    public List<CartItemDTO> getCart(@PathVariable Integer userId) {

        return getCartService.getCart(userId);

    }

}