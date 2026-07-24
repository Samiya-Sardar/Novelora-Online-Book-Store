package com.novelora.NoveloraAPI.repository;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.AddUserDTO;

@Repository
public class AddUserRepo {
	@Autowired
	private JdbcTemplate jdbcTemplate;
	
	public String addUser(AddUserDTO request) {
		SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
		        .withProcedureName("AddUser");
		MapSqlParameterSource params = new MapSqlParameterSource();

		params.addValue("p_full_name", request.getFullName());

		params.addValue("p_username", request.getUserName());

		params.addValue("p_emailid", request.getEmailId());

		params.addValue("p_role", request.getRole());

		params.addValue("p_password", request.getPassword());
		Map<String,Object> result = jdbcCall.execute(params);
		return (String) result.get("p_message");
	}

}
