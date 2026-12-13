package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.dto.DeleteUserDTO;
import com.novelora.NoveloraAPI.service.DeleteUserService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class DeleteUserController {

    @Autowired
    private DeleteUserService deleteUserService;

    @PostMapping("/deleteuser")
    public String deleteUser(@RequestBody DeleteUserDTO request) {

        return deleteUserService.deleteUser(request);

    }

}