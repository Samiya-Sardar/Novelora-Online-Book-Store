package com.novelora.NoveloraAPI.repository;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.UpdateUserRoleDTO;

@Repository
public class UpdateUserRoleRepo {
	 @Autowired
	    private JdbcTemplate jdbcTemplate;

	    public String updateUserRole(UpdateUserRoleDTO request) {

	        SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
	                .withProcedureName("UpdateUserRole");

	        MapSqlParameterSource params = new MapSqlParameterSource();

	        params.addValue("p_userid", request.getUserId());
	        params.addValue("p_user_role", request.getRole());

	        Map<String, Object> result = jdbcCall.execute(params);

	        return (String) result.get("p_message");

	    }

}
