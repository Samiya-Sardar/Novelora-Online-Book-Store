package com.novelora.NoveloraAPI.repository;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.RegisterUser;

@Repository
public class RegisterUserRepo {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public String registerUser(RegisterUser request) {

    	SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
    	        .withProcedureName("RegisterUser");

    	MapSqlParameterSource params = new MapSqlParameterSource();

    	params.addValue("p_username", request.getUsername());
    	params.addValue("p_fullname", request.getFullname());
    	params.addValue("p_emailid", request.getEmailId());
    	params.addValue("p_password", request.getPassword());

    	Map<String, Object> result = jdbcCall.execute(params);

    	return (String) result.get("p_message");

    }

}