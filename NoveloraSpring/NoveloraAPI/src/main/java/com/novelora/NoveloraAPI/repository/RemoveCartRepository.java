package com.novelora.NoveloraAPI.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class RemoveCartRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public void removeCart(Integer cartId){

        String sql = "CALL RemoveFromCart(?)";

        jdbcTemplate.update(sql, cartId);

    }

}