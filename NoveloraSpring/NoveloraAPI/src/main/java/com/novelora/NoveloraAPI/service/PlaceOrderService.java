package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.PlaceOrderDTO;
import com.novelora.NoveloraAPI.repository.PlaceOrderRepository;

@Service
public class PlaceOrderService {

    @Autowired
    private PlaceOrderRepository repository;

    public PlaceOrderDTO placeOrder(PlaceOrderDTO request) {

        return repository.placeOrder(request);

    }

}