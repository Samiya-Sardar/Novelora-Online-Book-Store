package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.dto.AddUserDTO;
import com.novelora.NoveloraAPI.service.AddUserService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class AddUserController {

    @Autowired
    private AddUserService addUserService;

    @PostMapping("/adduser")
    public String addUser(@RequestBody AddUserDTO request) {

        return addUserService.addUser(request);

    }

}