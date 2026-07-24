package com.novelora.NoveloraAPI.service;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.entity.Users;
import com.novelora.NoveloraAPI.repository.ViewUserRepo;

@Service
public class ViewUserService {
	@Autowired
	private ViewUserRepo viewuser;
	
	public List<Users> getAllUsers(){
		return viewuser.findAll();
	}

}
