package com.novelora.NoveloraAPI.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.entity.Category;
import com.novelora.NoveloraAPI.repository.CategoryRepo;

import jakarta.websocket.server.ServerEndpoint;

@Service
public class CategoryService {
	@Autowired
	private CategoryRepo categoryRepo;
	public List<Category> getAllCategories(){
		return categoryRepo.findAll();
	}

}
