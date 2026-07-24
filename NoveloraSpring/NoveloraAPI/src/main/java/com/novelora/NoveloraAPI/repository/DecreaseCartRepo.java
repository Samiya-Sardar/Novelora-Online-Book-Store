package com.novelora.NoveloraAPI.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class DecreaseCartRepo {
	
	 @Autowired
	    JdbcTemplate jdbcTemplate;

	    public void decreaseQuantity(Integer cartId){

	        String sql = "CALL DecreaseCartQuantity(?)";

	        jdbcTemplate.update(sql, cartId);

	    }

}
