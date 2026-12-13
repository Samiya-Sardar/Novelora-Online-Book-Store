package com.novelora.NoveloraAPI.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.entity.Users;
import com.novelora.NoveloraAPI.service.ViewUserService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class ViewUserController {

    @Autowired
    private ViewUserService userService;

    @GetMapping("/users")
    public List<Users> getAllUsers() {

        return userService.getAllUsers();

    }

}