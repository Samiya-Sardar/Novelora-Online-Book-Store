package com.novelora.NoveloraAPI.service;

import java.io.IOException;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

@Service
public class S3StorageService {

    private final S3Client s3Client;
    private final String bucketName;
    private final String publicBaseUrl;

    public S3StorageService(
            @Value("${aws.s3.region:ap-south-1}") String region,
            @Value("${aws.s3.media-bucket:novelora-media-649941508479}") String bucketName,
            @Value("${aws.s3.public-base-url:https://novelora.sardarsamiya.com}") String publicBaseUrl) {
        this.s3Client = S3Client.builder()
                .region(Region.of(region))
                .build();
        this.bucketName = bucketName;
        this.publicBaseUrl = publicBaseUrl.replaceAll("/+$", "");
    }

    public String uploadImage(String folder, String prefix, MultipartFile file) throws IOException {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please select an image file to upload");
        }

        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new IllegalArgumentException("Only image files (JPG, PNG, WEBP, etc.) are allowed");
        }

        String originalFilename = file.getOriginalFilename();
        String extension = ".jpg";
        if (originalFilename != null && originalFilename.contains(".")) {
            extension = originalFilename.substring(originalFilename.lastIndexOf(".")).toLowerCase();
        }

        String fileName = prefix + "_" + UUID.randomUUID().toString().substring(0, 8) + extension;
        String key = "images/" + folder + "/" + fileName;

        PutObjectRequest putRequest = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(key)
                .contentType(contentType)
                .cacheControl("public, max-age=31536000")
                .build();

        s3Client.putObject(putRequest, RequestBody.fromInputStream(file.getInputStream(), file.getSize()));

        return publicBaseUrl + "/" + key;
    }
}
