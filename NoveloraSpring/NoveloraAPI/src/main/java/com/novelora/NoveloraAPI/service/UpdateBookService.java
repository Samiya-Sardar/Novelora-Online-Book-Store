package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.AddBookDTO;
import com.novelora.NoveloraAPI.repository.UpdateBookRepo;

import jakarta.websocket.server.ServerEndpoint;


@Service
public class UpdateBookService {
	@Autowired
	private UpdateBookRepo repo;
	public String update(AddBookDTO book) {
		return repo.update(book);
	}

}
