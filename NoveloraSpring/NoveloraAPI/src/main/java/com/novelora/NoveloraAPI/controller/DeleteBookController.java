package com.novelora.NoveloraAPI.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.dto.DeleteBookDTO;
import com.novelora.NoveloraAPI.service.DeleteBookService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class DeleteBookController {

    @Autowired
    private DeleteBookService deleteBookService;

    @PostMapping("/deletebook")
    public String deleteBook(@RequestBody DeleteBookDTO dto) {

        return deleteBookService.deleteBook(dto);

    }

}