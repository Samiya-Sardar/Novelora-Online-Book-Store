package com.novelora.NoveloraAPI.repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Collections;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.UserAddressDTO;
import com.novelora.NoveloraAPI.dto.UserProfileDTO;

@Repository
public class UserProfileRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public UserProfileDTO getUserProfile(Integer userId) {
        try {
            SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
                    .withProcedureName("GetUserProfile");

            MapSqlParameterSource params = new MapSqlParameterSource();
            params.addValue("p_user_id", userId);

            Map<String, Object> result = jdbcCall.execute(params);
            List<Map<String, Object>> rows = (List<Map<String, Object>>) result.get("#result-set-1");

            if (rows != null && !rows.isEmpty()) {
                Map<String, Object> row = rows.get(0);
                UserProfileDTO dto = new UserProfileDTO();
                dto.setUserId((Integer) row.get("user_id"));
                dto.setUsername((String) row.get("user_name"));
                dto.setFullName((String) row.get("full_name"));
                dto.setEmail((String) row.get("email_id"));
                dto.setPassword((String) row.get("password"));
                dto.setRole((String) row.get("role"));
                dto.setProfilePicUrl((String) row.get("profile_pic_url"));
                dto.setMessage("SUCCESS");
                return dto;
            }
        } catch (Exception e) {
            // Fallback direct query if stored procedure not yet compiled
            try {
                String sql = "SELECT u.user_id, u.user_name, u.full_name, u.email_id, u.password, r.role_name AS role, u.profile_pic_url FROM users u INNER JOIN user_role r ON u.user_role_id = r.role_id WHERE u.user_id = ?";
                return jdbcTemplate.queryForObject(sql, new RowMapper<UserProfileDTO>() {
                    @Override
                    public UserProfileDTO mapRow(ResultSet rs, int rowNum) throws SQLException {
                        UserProfileDTO dto = new UserProfileDTO();
                        dto.setUserId(rs.getInt("user_id"));
                        dto.setUsername(rs.getString("user_name"));
                        dto.setFullName(rs.getString("full_name"));
                        dto.setEmail(rs.getString("email_id"));
                        dto.setPassword(rs.getString("password"));
                        dto.setRole(rs.getString("role"));
                        dto.setProfilePicUrl(rs.getString("profile_pic_url"));
                        dto.setMessage("SUCCESS");
                        return dto;
                    }
                }, userId);
            } catch (Exception ex) {
                System.err.println("Error querying user profile: " + ex.getMessage());
            }
        }
        return null;
    }

    public String updateUserProfile(UserProfileDTO dto) {
        try {
            SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
                    .withProcedureName("UpdateUserProfile");

            MapSqlParameterSource params = new MapSqlParameterSource();
            params.addValue("p_user_id", dto.getUserId());
            params.addValue("p_user_name", dto.getUsername());
            params.addValue("p_full_name", dto.getFullName());
            params.addValue("p_email_id", dto.getEmail());
            params.addValue("p_password", dto.getPassword());
            params.addValue("p_profile_pic_url", dto.getProfilePicUrl());

            Map<String, Object> result = jdbcCall.execute(params);
            return (String) result.get("p_message");
        } catch (Exception e) {
            // Fallback direct update
            try {
                if (dto.getPassword() != null && !dto.getPassword().trim().isEmpty()) {
                    jdbcTemplate.update(
                            "UPDATE users SET user_name = ?, full_name = ?, email_id = ?, password = ?, profile_pic_url = COALESCE(?, profile_pic_url) WHERE user_id = ?",
                            dto.getUsername(), dto.getFullName(), dto.getEmail(), dto.getPassword(), dto.getProfilePicUrl(), dto.getUserId()
                    );
                } else {
                    jdbcTemplate.update(
                            "UPDATE users SET user_name = ?, full_name = ?, email_id = ?, profile_pic_url = COALESCE(?, profile_pic_url) WHERE user_id = ?",
                            dto.getUsername(), dto.getFullName(), dto.getEmail(), dto.getProfilePicUrl(), dto.getUserId()
                    );
                }
                return "Profile updated successfully";
            } catch (Exception ex) {
                return "Failed to update profile: " + ex.getMessage();
            }
        }
    }

    public String updateProfilePicUrl(Integer userId, String picUrl) {
        try {
            jdbcTemplate.update("UPDATE users SET profile_pic_url = ? WHERE user_id = ?", picUrl, userId);
            return "Profile picture updated successfully";
        } catch (Exception e) {
            return "Failed to update profile picture: " + e.getMessage();
        }
    }

    public List<UserAddressDTO> getUserAddresses(Integer userId) {
        try {
            SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
                    .withProcedureName("GetUserAddresses");

            MapSqlParameterSource params = new MapSqlParameterSource();
            params.addValue("p_user_id", userId);

            Map<String, Object> result = jdbcCall.execute(params);
            List<Map<String, Object>> rows = (List<Map<String, Object>>) result.get("#result-set-1");

            if (rows != null) {
                return rows.stream().map(row -> {
                    UserAddressDTO dto = new UserAddressDTO();
                    dto.setAddressId((Integer) row.get("address_id"));
                    dto.setUserId((Integer) row.get("user_id"));
                    dto.setAddressType((String) row.get("address_type"));
                    dto.setCountry((String) row.get("country"));
                    dto.setCountryCode((String) row.get("country_code"));
                    dto.setStateCode((String) row.get("state_code"));
                    dto.setPhone((String) row.get("phone"));
                    dto.setHouseNo((String) row.get("house_no"));
                    dto.setStreet((String) row.get("street"));
                    dto.setCity((String) row.get("city"));
                    dto.setState((String) row.get("state"));
                    dto.setPincode((String) row.get("pincode"));
                    dto.setIsDefault((Boolean) row.get("is_default"));
                    return dto;
                }).toList();
            }
        } catch (Exception e) {
            // Fallback direct query
            try {
                String sql = "SELECT address_id, user_id, address_type, country, country_code, state_code, phone, house_no, street, city, state, pincode, is_default FROM user_addresses WHERE user_id = ? ORDER BY is_default DESC, address_id DESC";
                return jdbcTemplate.query(sql, (rs, rowNum) -> {
                    UserAddressDTO dto = new UserAddressDTO();
                    dto.setAddressId(rs.getInt("address_id"));
                    dto.setUserId(rs.getInt("user_id"));
                    dto.setAddressType(rs.getString("address_type"));
                    dto.setCountry(rs.getString("country"));
                    dto.setCountryCode(rs.getString("country_code"));
                    dto.setStateCode(rs.getString("state_code"));
                    dto.setPhone(rs.getString("phone"));
                    dto.setHouseNo(rs.getString("house_no"));
                    dto.setStreet(rs.getString("street"));
                    dto.setCity(rs.getString("city"));
                    dto.setState(rs.getString("state"));
                    dto.setPincode(rs.getString("pincode"));
                    dto.setIsDefault(rs.getBoolean("is_default"));
                    return dto;
                }, userId);
            } catch (Exception ex) {
                System.err.println("Error querying user addresses: " + ex.getMessage());
            }
        }
        return Collections.emptyList();
    }

    public UserAddressDTO addOrUpdateAddress(UserAddressDTO dto) {
        try {
            SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
                    .withProcedureName("AddOrUpdateAddress");

            MapSqlParameterSource params = new MapSqlParameterSource();
            params.addValue("p_address_id", dto.getAddressId());
            params.addValue("p_user_id", dto.getUserId());
            params.addValue("p_address_type", dto.getAddressType() != null ? dto.getAddressType() : "Home");
            params.addValue("p_country", dto.getCountry());
            params.addValue("p_country_code", dto.getCountryCode());
            params.addValue("p_phone", dto.getPhone());
            params.addValue("p_house_no", dto.getHouseNo());
            params.addValue("p_street", dto.getStreet());
            params.addValue("p_city", dto.getCity());
            params.addValue("p_state", dto.getState());
            params.addValue("p_state_code", dto.getStateCode());
            params.addValue("p_pincode", dto.getPincode());
            params.addValue("p_is_default", dto.getIsDefault() != null ? dto.getIsDefault() : false);

            Map<String, Object> result = jdbcCall.execute(params);
            dto.setAddressId((Integer) result.get("p_out_address_id"));
            dto.setMessage((String) result.get("p_message"));
            return dto;
        } catch (Exception e) {
            // Fallback direct SQL
            try {
                if (Boolean.TRUE.equals(dto.getIsDefault())) {
                    jdbcTemplate.update("UPDATE user_addresses SET is_default = FALSE WHERE user_id = ?", dto.getUserId());
                }

                if (dto.getAddressId() != null && dto.getAddressId() > 0) {
                    jdbcTemplate.update(
                            "UPDATE user_addresses SET address_type = ?, phone = ?, house_no = ?, street = ?, city = ?, state = ?, pincode = ?, is_default = ? WHERE address_id = ? AND user_id = ?",
                            dto.getAddressType(), dto.getPhone(), dto.getHouseNo(), dto.getStreet(), dto.getCity(), dto.getState(), dto.getPincode(), dto.getIsDefault(), dto.getAddressId(), dto.getUserId()
                    );
                    dto.setMessage("Address updated successfully");
                } else {
                    jdbcTemplate.update(
                            "INSERT INTO user_addresses (user_id, address_type, phone, house_no, street, city, state, pincode, is_default) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                            dto.getUserId(), dto.getAddressType() != null ? dto.getAddressType() : "Home", dto.getPhone(), dto.getHouseNo(), dto.getStreet(), dto.getCity(), dto.getState(), dto.getPincode(), dto.getIsDefault() != null ? dto.getIsDefault() : false
                    );
                    Integer id = jdbcTemplate.queryForObject("SELECT LAST_INSERT_ID()", Integer.class);
                    dto.setAddressId(id);
                    dto.setMessage("Address added successfully");
                }
                return dto;
            } catch (Exception ex) {
                dto.setMessage("Failed to save address: " + ex.getMessage());
                return dto;
            }
        }
    }

    public String deleteAddress(Integer addressId, Integer userId) {
        try {
            SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
                    .withProcedureName("DeleteUserAddress");

            MapSqlParameterSource params = new MapSqlParameterSource();
            params.addValue("p_address_id", addressId);
            params.addValue("p_user_id", userId);

            Map<String, Object> result = jdbcCall.execute(params);
            return (String) result.get("p_message");
        } catch (Exception e) {
            try {
                jdbcTemplate.update("DELETE FROM user_addresses WHERE address_id = ? AND user_id = ?", addressId, userId);
                return "Address deleted successfully";
            } catch (Exception ex) {
                return "Failed to delete address: " + ex.getMessage();
            }
        }
    }
}
