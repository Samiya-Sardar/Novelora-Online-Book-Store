package com.novelora.NoveloraAPI.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.CartItemDTO;

@Repository
public class GetCartRepo {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<CartItemDTO> getCart(Integer userId) {

        String sql = "CALL GetCart(?)";

        return jdbcTemplate.query(sql, new Object[] { userId }, (rs, rowNum) -> {

            CartItemDTO cart = new CartItemDTO();

            cart.setCartId(rs.getInt("cart_id"));
            cart.setBookId(rs.getInt("book_id"));
            cart.setTitle(rs.getString("title"));
            cart.setAuthor(rs.getString("author"));
            cart.setPrice(rs.getDouble("price"));
            cart.setImageUrl(rs.getString("image_url"));
            cart.setQuantity(rs.getInt("quantity"));
            cart.setTotalPrice(rs.getDouble("total_price"));

            return cart;

        });

    }

}