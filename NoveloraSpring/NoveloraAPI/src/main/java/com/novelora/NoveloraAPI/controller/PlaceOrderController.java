package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.novelora.NoveloraAPI.dto.PlaceOrderDTO;
import com.novelora.NoveloraAPI.service.PlaceOrderService;

@RestController
@CrossOrigin(origins = "*")
public class PlaceOrderController {

    @Autowired
    private PlaceOrderService service;

    @PostMapping("/placeOrder")
    public PlaceOrderDTO placeOrder(@RequestBody PlaceOrderDTO request) {

        return service.placeOrder(request);

    }

}