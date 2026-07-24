package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.AddUserDTO;
import com.novelora.NoveloraAPI.repository.AddUserRepo;

@Service
public class AddUserService {

    @Autowired
    private AddUserRepo addUserRepository;

    public String addUser(AddUserDTO request) {

        return addUserRepository.addUser(request);

    }

}