package com.novelora.NoveloraAPI.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
	@Table(name="books")
	public class Book {

	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    @Column(name="book_id")
	    private Integer bookId;

	    @Column(name="title")
	    private String title;

	    @Column(name="author")
	    private String author;

	    @Column(name="category_id")
	    private Integer categoryId;

	    @Column(name="book_type_id")
	    private Integer bookTypeId;

	    @Column(name="publisher")
	    private String publisher;

	    @Column(name="publication_year")
	    private Integer publicationYear;

	    @Column(name="language")
	    private String language;

	    @Column(name="description")
	    private String description;

	    @Column(name="price")
	    private Double price;

	    @Column(name="stock_quantity")
	    private Integer stockQuantity;

	    @Column(name="image_url")
	    private String imageUrl;

	    @Column(name="status")
	    private String status;

	    @Column(name="created_at")
	    private LocalDateTime createdAt;

	    @Column(name="updated_at")
	    private LocalDateTime updatedAt;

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

		public Integer getCategoryId() {
			return categoryId;
		}

		public void setCategoryId(Integer categoryId) {
			this.categoryId = categoryId;
		}

		public Integer getBookTypeId() {
			return bookTypeId;
		}

		public void setBookTypeId(Integer bookTypeId) {
			this.bookTypeId = bookTypeId;
		}

		public String getPublisher() {
			return publisher;
		}

		public void setPublisher(String publisher) {
			this.publisher = publisher;
		}

		public Integer getPublicationYear() {
			return publicationYear;
		}

		public void setPublicationYear(Integer publicationYear) {
			this.publicationYear = publicationYear;
		}

		public String getLanguage() {
			return language;
		}

		public void setLanguage(String language) {
			this.language = language;
		}

		public String getDescription() {
			return description;
		}

		public void setDescription(String description) {
			this.description = description;
		}

		public Double getPrice() {
			return price;
		}

		public void setPrice(Double price) {
			this.price = price;
		}

		public Integer getStockQuantity() {
			return stockQuantity;
		}

		public void setStockQuantity(Integer stockQuantity) {
			this.stockQuantity = stockQuantity;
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

		public LocalDateTime getCreatedAt() {
			return createdAt;
		}

		public void setCreatedAt(LocalDateTime createdAt) {
			this.createdAt = createdAt;
		}

		public LocalDateTime getUpdatedAt() {
			return updatedAt;
		}

		public void setUpdatedAt(LocalDateTime updatedAt) {
			this.updatedAt = updatedAt;
		}

	}


