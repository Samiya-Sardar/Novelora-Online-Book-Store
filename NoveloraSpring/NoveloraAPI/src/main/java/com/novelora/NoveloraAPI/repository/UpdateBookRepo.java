package com.novelora.NoveloraAPI.repository;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.AddBookDTO;

@Repository
public class UpdateBookRepo {
	@Autowired
	private JdbcTemplate jdbcTemplate;
	
	public String update(AddBookDTO book) {
		SimpleJdbcCall jdbcCall=new SimpleJdbcCall(jdbcTemplate).withProcedureName("UpdateBook");
		Map<String,Object> result=jdbcCall.execute(
				new MapSqlParameterSource()
				.addValue("p_book_id", book.getBookId())
				.addValue("p_title", book.getTitle())
				.addValue("p_language", book.getLanguage())
				.addValue("p_author", book.getAuthor())
				.addValue("p_description", book.getDescription())
				.addValue("p_image_url", book.getImageUrl())
				.addValue("p_publisher", book.getPublisher())
				.addValue("p_price", book.getPrice())
				.addValue("p_publishing_year", book.getPublicationYear())
				.addValue("p_category_id", book.getCategoryId())
				.addValue("p_stock_quantity", book.getStockQuantity())
				
				);

		if (book.getBookTypeId() != null) {
			jdbcTemplate.update(
				"UPDATE books SET book_type_id = ? WHERE book_id = ?",
				book.getBookTypeId(), book.getBookId()
			);
		}

		return(String) result.get("p_message");
	}

}
