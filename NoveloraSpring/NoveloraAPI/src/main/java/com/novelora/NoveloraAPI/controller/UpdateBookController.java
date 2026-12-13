package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.dto.AddBookDTO;
import com.novelora.NoveloraAPI.service.UpdateBookService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class UpdateBookController {
	@Autowired
	private UpdateBookService service;
	
	@PostMapping("/updatebook")
	public String update(
			@RequestBody AddBookDTO book) {
		return service.update(book);
	}

}
