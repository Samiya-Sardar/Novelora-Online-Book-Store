package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.DeleteUserDTO;
import com.novelora.NoveloraAPI.repository.DeleteUserRepo;

@Service
public class DeleteUserService {

    @Autowired
    private DeleteUserRepo deleteUserRepo;

    public String deleteUser(DeleteUserDTO request) {

        return deleteUserRepo.deleteUser(request);

    }

}