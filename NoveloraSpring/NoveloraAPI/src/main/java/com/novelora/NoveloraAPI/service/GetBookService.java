package com.novelora.NoveloraAPI.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.entity.Book;
import com.novelora.NoveloraAPI.repository.GetBookRepo;

@Service
public class GetBookService {
	
	

	    @Autowired
	    private GetBookRepo bookRepository;

	    public List<Book> getAllBooks(){

	        return bookRepository.findAll();

	    }
	    
	    public Book getBookById(Integer id) {

	        return bookRepository.findById(id).orElse(null);

	    }

	}

	


