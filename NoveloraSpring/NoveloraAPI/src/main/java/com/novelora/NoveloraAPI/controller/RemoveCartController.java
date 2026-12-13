package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.novelora.NoveloraAPI.service.RemoveCartService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class RemoveCartController {

    @Autowired
    private RemoveCartService service;

    @PostMapping("/cart/remove/{cartId}")
    public void removeCart(@PathVariable Integer cartId){

        service.removeCart(cartId);

    }

}