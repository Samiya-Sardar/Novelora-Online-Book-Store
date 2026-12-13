package com.novelora.NoveloraAPI.dto;

public class WishlistItemDTO {

    private Integer wishlistId;
    private Integer bookId;
    private String title;
    private String author;
    private Double price;
    private String imageUrl;
    private String status;
    private Integer stockQuantity;
    private String categoryName;

    public WishlistItemDTO() {
    }

    public WishlistItemDTO(Integer wishlistId, Integer bookId, String title, String author,
                           Double price, String imageUrl, String status, Integer stockQuantity, String categoryName) {
        this.wishlistId = wishlistId;
        this.bookId = bookId;
        this.title = title;
        this.author = author;
        this.price = price;
        this.imageUrl = imageUrl;
        this.status = status;
        this.stockQuantity = stockQuantity;
        this.categoryName = categoryName;
    }

    public Integer getWishlistId() {
        return wishlistId;
    }

    public void setWishlistId(Integer wishlistId) {
        this.wishlistId = wishlistId;
    }

    public Integer getBookId() {
        return bookId;
    }

    public void setBookId(Integer bookId) {
        this.bookId = bookId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Integer getStockQuantity() {
        return stockQuantity;
    }

    public void setStockQuantity(Integer stockQuantity) {
        this.stockQuantity = stockQuantity;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }
}
