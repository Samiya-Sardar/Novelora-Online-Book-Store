package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.DeleteBookDTO;
import com.novelora.NoveloraAPI.repository.DeleteBookRepo;

@Service
public class DeleteBookService {

    @Autowired
    private DeleteBookRepo deleteBookRepo;

    public String deleteBook(DeleteBookDTO dto) {

        return deleteBookRepo.deleteBook(dto);

    }

}