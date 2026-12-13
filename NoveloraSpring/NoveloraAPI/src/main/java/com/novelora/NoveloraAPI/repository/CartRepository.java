package com.novelora.NoveloraAPI.repository;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.CartDTO;

@Repository
public class CartRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public CartDTO addToCart(CartDTO cartDTO) {

        SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
                .withProcedureName("AddToCart");

        Map<String, Object> inParams = new HashMap<>();

        inParams.put("p_user_id", cartDTO.getUserId());
        inParams.put("p_book_id", cartDTO.getBookId());

        Map<String, Object> out = jdbcCall.execute(inParams);

        CartDTO response = new CartDTO();

        response.setUserId(cartDTO.getUserId());
        response.setBookId(cartDTO.getBookId());
        String msg = (String) out.get("p_message");
        if (msg == null) {
            msg = (String) out.get("P_MESSAGE");
        }
        if (msg == null) {
            msg = "Book added to cart";
        }
        response.setMessage(msg);

        return response;
    }

}