package com.novelora.NoveloraAPI.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.entity.BookType;

@Repository
public interface BookTypeRepo extends JpaRepository<BookType, Integer> {
}
