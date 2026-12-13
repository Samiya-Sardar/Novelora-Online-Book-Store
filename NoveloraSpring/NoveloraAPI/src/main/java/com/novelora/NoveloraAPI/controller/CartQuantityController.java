package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.service.DecreaseCartService;
import com.novelora.NoveloraAPI.service.IncreaseCartService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class CartQuantityController {
	
	 @Autowired
	    private IncreaseCartService iservice;

	    @PostMapping("/cart/increase/{cartId}")
	    public void increaseQuantity(@PathVariable Integer cartId){

	        iservice.increaseQuantity(cartId);

	    }
	    
	    @Autowired
	    private DecreaseCartService dservice;

	    @PostMapping("/cart/decrease/{cartId}")
	    public void decreaseQuantity(@PathVariable Integer cartId){

	        dservice.decreaseQuantity(cartId);

	    }

}
