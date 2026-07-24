package com.novelora.NoveloraAPI.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.entity.Users;

@Repository
public interface ViewUserRepo extends JpaRepository<Users, Integer> {

}