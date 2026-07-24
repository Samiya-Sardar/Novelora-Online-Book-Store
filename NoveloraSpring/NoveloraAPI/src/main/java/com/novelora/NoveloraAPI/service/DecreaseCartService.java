package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.repository.DecreaseCartRepo;

@Service
public class DecreaseCartService {
	
	 @Autowired
	    private DecreaseCartRepo repository;

	    public void decreaseQuantity(Integer cartId){

	        repository.decreaseQuantity(cartId);

	    }

}
