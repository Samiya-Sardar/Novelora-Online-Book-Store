package com.novelora.NoveloraAPI.dto;

public class WishlistDTO {

    private Integer wishlistId;
    private Integer userId;
    private Integer bookId;
    private String message;

    public WishlistDTO() {
    }

    public WishlistDTO(Integer wishlistId, Integer userId, Integer bookId, String message) {
        this.wishlistId = wishlistId;
        this.userId = userId;
        this.bookId = bookId;
        this.message = message;
    }

    public Integer getWishlistId() {
        return wishlistId;
    }

    public void setWishlistId(Integer wishlistId) {
        this.wishlistId = wishlistId;
    }

    public Integer getUserId() {
        return userId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public Integer getBookId() {
        return bookId;
    }

    public void setBookId(Integer bookId) {
        this.bookId = bookId;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
