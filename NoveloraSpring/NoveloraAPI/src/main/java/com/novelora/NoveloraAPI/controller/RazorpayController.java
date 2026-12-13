package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.novelora.NoveloraAPI.dto.RazorpayOrderRequest;
import com.novelora.NoveloraAPI.dto.RazorpayOrderResponse;
import com.novelora.NoveloraAPI.service.RazorpayService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class RazorpayController {

    @Autowired
    private RazorpayService razorpayService;

    @PostMapping("/createRazorpayOrder")
    public RazorpayOrderResponse createOrder(
            @RequestBody RazorpayOrderRequest request) {

        return razorpayService.createOrder(request);

    }

}