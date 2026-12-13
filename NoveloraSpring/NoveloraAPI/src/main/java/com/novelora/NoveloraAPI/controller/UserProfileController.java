package com.novelora.NoveloraAPI.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.novelora.NoveloraAPI.dto.UserAddressDTO;
import com.novelora.NoveloraAPI.dto.UserProfileDTO;
import com.novelora.NoveloraAPI.service.UserProfileService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class UserProfileController {

    @Autowired
    private UserProfileService userProfileService;

    @GetMapping("/profile/{userId}")
    public ResponseEntity<UserProfileDTO> getUserProfile(@PathVariable Integer userId) {
        UserProfileDTO profile = userProfileService.getUserProfile(userId);
        if (profile != null) {
            return ResponseEntity.ok(profile);
        }
        return ResponseEntity.notFound().build();
    }

    @PutMapping("/profile/{userId}")
    public ResponseEntity<Map<String, Object>> updateUserProfile(
            @PathVariable Integer userId,
            @RequestBody UserProfileDTO dto) {
        dto.setUserId(userId);
        String message = userProfileService.updateUserProfile(dto);
        Map<String, Object> response = new HashMap<>();
        response.put("message", message);
        response.put("success", !message.toLowerCase().contains("already in use") && !message.toLowerCase().contains("fail"));
        return ResponseEntity.ok(response);
    }

    @PostMapping("/profile/{userId}/picture")
    public ResponseEntity<Map<String, String>> uploadProfilePicture(
            @PathVariable Integer userId,
            @RequestParam("file") MultipartFile file) {
        Map<String, String> response = new HashMap<>();
        try {
            String fileUrl = userProfileService.uploadProfilePicture(userId, file);
            response.put("url", fileUrl);
            response.put("message", "Picture uploaded successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("error", "Failed to upload picture: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @PostMapping("/profile/{userId}/picture-url")
    public ResponseEntity<Map<String, String>> updateProfilePicUrl(
            @PathVariable Integer userId,
            @RequestBody Map<String, String> payload) {
        String url = payload.get("url");
        String message = userProfileService.updateProfilePicUrl(userId, url);
        Map<String, String> response = new HashMap<>();
        response.put("message", message);
        response.put("url", url);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/profile/address/{userId}")
    public ResponseEntity<List<UserAddressDTO>> getUserAddresses(@PathVariable Integer userId) {
        List<UserAddressDTO> addresses = userProfileService.getUserAddresses(userId);
        return ResponseEntity.ok(addresses);
    }

    @PostMapping("/profile/address")
    public ResponseEntity<UserAddressDTO> addOrUpdateAddress(@RequestBody UserAddressDTO dto) {
        UserAddressDTO result = userProfileService.addOrUpdateAddress(dto);
        return ResponseEntity.ok(result);
    }

    @DeleteMapping("/profile/address/{addressId}/user/{userId}")
    public ResponseEntity<Map<String, String>> deleteAddress(
            @PathVariable Integer addressId,
            @PathVariable Integer userId) {
        String message = userProfileService.deleteAddress(addressId, userId);
        Map<String, String> response = new HashMap<>();
        response.put("message", message);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/profile/address/{addressId}")
    public ResponseEntity<Map<String, String>> deleteAddressWithoutUser(
            @PathVariable Integer addressId,
            @RequestParam(value = "userId", required = false) Integer userId) {
        String message = userProfileService.deleteAddress(addressId, userId != null ? userId : 0);
        Map<String, String> response = new HashMap<>();
        response.put("message", message);
        return ResponseEntity.ok(response);
    }
}
