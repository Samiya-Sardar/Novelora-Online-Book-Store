package com.novelora.NoveloraAPI.service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.novelora.NoveloraAPI.dto.UserAddressDTO;
import com.novelora.NoveloraAPI.dto.UserProfileDTO;
import com.novelora.NoveloraAPI.repository.UserProfileRepository;

@Service
public class UserProfileService {

    @Autowired
    private UserProfileRepository userProfileRepository;

    public UserProfileDTO getUserProfile(Integer userId) {
        return userProfileRepository.getUserProfile(userId);
    }

    public String updateUserProfile(UserProfileDTO dto) {
        return userProfileRepository.updateUserProfile(dto);
    }

    public String uploadProfilePicture(Integer userId, MultipartFile file) throws IOException {
        String uploadDirStr = "uploads";
        File uploadDir = new File(uploadDirStr);
        if (!uploadDir.exists()) {
            uploadDir.mkdirs();
        }

        String originalFilename = file.getOriginalFilename();
        String extension = "";
        if (originalFilename != null && originalFilename.contains(".")) {
            extension = originalFilename.substring(originalFilename.lastIndexOf("."));
        } else {
            extension = ".jpg";
        }

        String newFileName = "user_" + userId + "_" + UUID.randomUUID().toString().substring(0, 8) + extension;
        Path targetPath = Paths.get(uploadDirStr, newFileName);
        Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

        // Also copy to frontend public/uploads directory if exists, so it's readily accessible
        try {
            Path frontendUploadDir = Paths.get("..", "novelora", "public", "uploads");
            if (!Files.exists(frontendUploadDir)) {
                Files.createDirectories(frontendUploadDir);
            }
            Files.copy(targetPath, frontendUploadDir.resolve(newFileName), StandardCopyOption.REPLACE_EXISTING);
        } catch (Exception e) {
            // Non-critical, ignore
        }

        String fileUrl = "http://localhost:8080/uploads/" + newFileName;
        userProfileRepository.updateProfilePicUrl(userId, fileUrl);
        return fileUrl;
    }

    public String updateProfilePicUrl(Integer userId, String url) {
        return userProfileRepository.updateProfilePicUrl(userId, url);
    }

    public List<UserAddressDTO> getUserAddresses(Integer userId) {
        return userProfileRepository.getUserAddresses(userId);
    }

    public UserAddressDTO addOrUpdateAddress(UserAddressDTO dto) {
        return userProfileRepository.addOrUpdateAddress(dto);
    }

    public String deleteAddress(Integer addressId, Integer userId) {
        return userProfileRepository.deleteAddress(addressId, userId);
    }
}
