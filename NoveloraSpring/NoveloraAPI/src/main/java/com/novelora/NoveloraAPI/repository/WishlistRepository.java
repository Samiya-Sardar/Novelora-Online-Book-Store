package com.novelora.NoveloraAPI.repository;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.WishlistDTO;
import com.novelora.NoveloraAPI.dto.WishlistItemDTO;

@Repository
public class WishlistRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public WishlistDTO addToWishlist(WishlistDTO dto) {
        SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
                .withProcedureName("AddToWishlist");

        MapSqlParameterSource params = new MapSqlParameterSource();
        params.addValue("p_user_id", dto.getUserId());
        params.addValue("p_book_id", dto.getBookId());

        Map<String, Object> out = jdbcCall.execute(params);

        String msg = (String) out.get("p_message");
        if (msg == null) {
            msg = (String) out.get("P_MESSAGE");
        }
        if (msg == null) {
            msg = "Book added to your wishlist";
        }

        dto.setMessage(msg);
        return dto;
    }

    public List<WishlistItemDTO> getWishlist(Integer userId) {
        String sql = "CALL GetWishlist(?)";

        return jdbcTemplate.query(sql, new Object[]{ userId }, (rs, rowNum) -> {
            WishlistItemDTO item = new WishlistItemDTO();
            item.setWishlistId(rs.getInt("wishlist_id"));
            item.setBookId(rs.getInt("book_id"));
            item.setTitle(rs.getString("title"));
            item.setAuthor(rs.getString("author"));
            item.setPrice(rs.getDouble("price"));
            item.setImageUrl(rs.getString("image_url"));
            item.setStatus(rs.getString("status"));
            item.setStockQuantity(rs.getInt("stock_quantity"));
            item.setCategoryName(rs.getString("category_name"));
            return item;
        });
    }

    public WishlistDTO removeFromWishlist(Integer wishlistId) {
        SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
                .withProcedureName("RemoveFromWishlist");

        MapSqlParameterSource params = new MapSqlParameterSource();
        params.addValue("p_wishlist_id", wishlistId);

        Map<String, Object> out = jdbcCall.execute(params);

        String msg = (String) out.get("p_message");
        if (msg == null) {
            msg = (String) out.get("P_MESSAGE");
        }
        if (msg == null) {
            msg = "Book removed from wishlist";
        }

        WishlistDTO dto = new WishlistDTO();
        dto.setWishlistId(wishlistId);
        dto.setMessage(msg);
        return dto;
    }
}
