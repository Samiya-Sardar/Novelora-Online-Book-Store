package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.LoginUser;
import com.novelora.NoveloraAPI.repository.LoginUserRepo;

@Service
public class LoginUserService {

    @Autowired
    private LoginUserRepo loginUserRepo;

    public LoginUser loginUser(LoginUser request) {

        return loginUserRepo.loginUser(request);

    }

}