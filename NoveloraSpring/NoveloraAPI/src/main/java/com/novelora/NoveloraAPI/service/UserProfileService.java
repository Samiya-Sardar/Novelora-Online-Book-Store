package com.novelora.NoveloraAPI.service;

import java.io.IOException;
import java.util.List;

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

    @Autowired
    private S3StorageService s3StorageService;

    public UserProfileDTO getUserProfile(Integer userId) {
        return userProfileRepository.getUserProfile(userId);
    }

    public String updateUserProfile(UserProfileDTO dto) {
        return userProfileRepository.updateUserProfile(dto);
    }

    public String uploadProfilePicture(Integer userId, MultipartFile file) throws IOException {
        String fileUrl = s3StorageService.uploadImage("profiles", "user_" + userId, file);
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
