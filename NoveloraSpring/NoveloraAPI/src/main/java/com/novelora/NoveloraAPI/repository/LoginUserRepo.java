package com.novelora.NoveloraAPI.repository;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.LoginUser;

@Repository
public class LoginUserRepo {
	@Autowired
	private JdbcTemplate jdbcTemplate;
	
	public LoginUser loginUser(LoginUser request) {
		SimpleJdbcCall jdbcCall=new SimpleJdbcCall(jdbcTemplate).withProcedureName("LoginUser");
		MapSqlParameterSource params= new MapSqlParameterSource();
		params.addValue("p_username", request.getUsername());
		params.addValue("p_password", request.getPassword());
		
		Map<String,Object> result=jdbcCall.execute(params);
		
		request.setUserId((Integer) result.get("p_out_userid"));
		request.setUsername((String) result.get("p_out_username"));
		request.setRole((String) result.get("p_out_role"));
		request.setMessage((String) result.get("p_message"));
		request.setPassword(request.getPassword());
		request.setEmail((String) result.get("p_emailid"));
		request.setName((String) result.get("p_name"));
		return request;
		
	}

}
