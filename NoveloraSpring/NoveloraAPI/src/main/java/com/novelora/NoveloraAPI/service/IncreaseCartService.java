package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.repository.IncreaseCartRepo;

import jakarta.websocket.server.ServerEndpoint;

@Service
public class IncreaseCartService {
	

    @Autowired
    private IncreaseCartRepo repository;

    public void increaseQuantity(Integer cartId){

        repository.increaseQuantity(cartId);

    }

}
