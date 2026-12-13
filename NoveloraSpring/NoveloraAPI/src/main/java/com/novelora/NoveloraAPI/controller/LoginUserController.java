package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.dto.LoginUser;
import com.novelora.NoveloraAPI.service.LoginUserService;
@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class LoginUserController {
	@Autowired
	private LoginUserService loginUserService;
	
	@PostMapping("/login")
	public LoginUser loginUser(@RequestBody LoginUser request) {
		return loginUserService.loginUser(request);
	}

}
