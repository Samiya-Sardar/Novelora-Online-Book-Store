package com.novelora.NoveloraAPI.repository;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.DeleteBookDTO;

@Repository
public class DeleteBookRepo {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public String deleteBook(DeleteBookDTO request) {

        SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
                .withProcedureName("DeleteBook");

        MapSqlParameterSource params = new MapSqlParameterSource();

        params.addValue("p_book_id", request.getBookId());

        Map<String, Object> result = jdbcCall.execute(params);

        return (String) result.get("p_message");

    }

}