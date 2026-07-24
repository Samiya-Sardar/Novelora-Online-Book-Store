package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.dto.RegisterUser;
import com.novelora.NoveloraAPI.service.RegisterUserService;

@RestController
public class RegisterUserController {

    @Autowired
    private RegisterUserService registerUserService;

    @PostMapping("/register")
    public String registerUser(@RequestBody RegisterUser request) {

        return registerUserService.registerUser(request);

    }

}