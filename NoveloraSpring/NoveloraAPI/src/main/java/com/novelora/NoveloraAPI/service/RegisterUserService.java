package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.RegisterUser;
import com.novelora.NoveloraAPI.repository.RegisterUserRepo;

@Service
public class RegisterUserService {

    @Autowired
    private RegisterUserRepo registerUserRepo;

    public String registerUser(RegisterUser request) {

        return registerUserRepo.registerUser(request);

    }

}