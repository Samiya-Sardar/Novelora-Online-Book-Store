package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.dto.AddBookDTO;
import com.novelora.NoveloraAPI.service.AddBookService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class AddBookController {

    @Autowired
    private AddBookService addBookService;

    @PostMapping("/addbook")
    public String addBook(@RequestBody AddBookDTO request) {

        return addBookService.addBook(request);

    }

}