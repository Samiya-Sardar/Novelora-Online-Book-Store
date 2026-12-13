package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.dto.UpdateUserRoleDTO;
import com.novelora.NoveloraAPI.service.UpdateUserRoleService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class UpdateUserRoleController {

    @Autowired
    private UpdateUserRoleService updateUserRoleService;

    @PostMapping("/userrole")
    public String updateUserRole(@RequestBody UpdateUserRoleDTO request) {

        return updateUserRoleService.updateUserRole(request);

    }

}