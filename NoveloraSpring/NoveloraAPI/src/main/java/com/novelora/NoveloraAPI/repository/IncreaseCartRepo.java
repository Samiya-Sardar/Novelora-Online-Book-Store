package com.novelora.NoveloraAPI.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class IncreaseCartRepo {

	@Autowired
    JdbcTemplate jdbcTemplate;

    public void increaseQuantity(Integer cartId){

        String sql = "CALL IncreaseCartQuantity(?)";

        jdbcTemplate.update(sql, cartId);

    }

}
