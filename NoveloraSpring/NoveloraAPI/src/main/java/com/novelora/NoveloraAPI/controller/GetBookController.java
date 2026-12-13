package com.novelora.NoveloraAPI.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.novelora.NoveloraAPI.entity.Book;
import com.novelora.NoveloraAPI.service.GetBookService;


@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class GetBookController {

    @Autowired
    private GetBookService bookService;

    @GetMapping("/books")
    public List<Book> getAllBooks(){

    	 return bookService.getAllBooks();
    }
    
    @GetMapping("/book/{id}")
    public Book getBookById(@PathVariable Integer id) {

        return bookService.getBookById(id);

    }

}
