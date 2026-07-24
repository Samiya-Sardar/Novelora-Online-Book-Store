package com.novelora.NoveloraAPI.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.CartItemDTO;
import com.novelora.NoveloraAPI.repository.GetCartRepo;

@Service
public class GetCartService {

    @Autowired
    private GetCartRepo getCartRepository;

    public List<CartItemDTO> getCart(Integer userId) {

        return getCartRepository.getCart(userId);

    }

}