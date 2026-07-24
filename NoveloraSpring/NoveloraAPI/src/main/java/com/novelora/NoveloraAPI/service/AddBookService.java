package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.AddBookDTO;
import com.novelora.NoveloraAPI.repository.AddBookRepo;

@Service
public class AddBookService {

    @Autowired
    private AddBookRepo addBookRepo;

    public String addBook(AddBookDTO request) {

        return addBookRepo.addBook(request);

    }

}