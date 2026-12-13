package com.novelora.NoveloraAPI.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.entity.BookType;
import com.novelora.NoveloraAPI.repository.BookTypeRepo;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class BookTypeController {

    @Autowired
    private BookTypeRepo bookTypeRepo;

    @GetMapping("/book-types")
    public List<BookType> getAllBookTypes() {
        return bookTypeRepo.findAll();
    }
}
