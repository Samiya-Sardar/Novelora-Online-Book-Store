package com.novelora.NoveloraAPI.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.config.JpaRepositoryConfigExtension;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.entity.Category;

@Repository
public interface CategoryRepo extends JpaRepository<Category,Integer>{

}
