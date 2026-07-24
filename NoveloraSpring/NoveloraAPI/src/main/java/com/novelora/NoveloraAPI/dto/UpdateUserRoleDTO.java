package com.novelora.NoveloraAPI.dto;

public class UpdateUserRoleDTO {
	private Integer userId;
	private String role;
	public Integer getUserId() {
		return userId;
	}
	public void setUserId(Integer userId) {
		this.userId = userId;
	}
	public String getRole() {
		return role;
	}
	public void setRole(String role) {
		this.role = role;
	}
	

}
