package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.repository.RemoveCartRepository;

@Service
public class RemoveCartService {

    @Autowired
    private RemoveCartRepository repository;

    public void removeCart(Integer cartId){

        repository.removeCart(cartId);

    }

}