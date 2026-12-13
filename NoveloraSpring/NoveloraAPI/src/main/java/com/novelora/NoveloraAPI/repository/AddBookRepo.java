package com.novelora.NoveloraAPI.repository;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.AddBookDTO;

@Repository
public class AddBookRepo {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public String addBook(AddBookDTO request) {

        SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
                .withProcedureName("AddBook");

        MapSqlParameterSource params = new MapSqlParameterSource();

        params.addValue("p_title", request.getTitle());
        params.addValue("p_author", request.getAuthor());
        params.addValue("p_category_id", request.getCategoryId());
        params.addValue("p_publisher", request.getPublisher());
        params.addValue("p_publication_year", request.getPublicationYear());
        params.addValue("p_language", request.getLanguage());
        params.addValue("p_description", request.getDescription());
        params.addValue("p_price", request.getPrice());
        params.addValue("p_stock_quantity", request.getStockQuantity());
        params.addValue("p_image_url", request.getImageUrl());

        Map<String, Object> result = jdbcCall.execute(params);

        if (request.getBookTypeId() != null) {
            jdbcTemplate.update(
                "UPDATE books SET book_type_id = ? WHERE title = ? AND author = ?",
                request.getBookTypeId(), request.getTitle(), request.getAuthor()
            );
        }

        return (String) result.get("p_message");

    }

}