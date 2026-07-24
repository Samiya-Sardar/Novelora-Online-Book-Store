package com.novelora.NoveloraAPI.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.UpdateUserRoleDTO;
import com.novelora.NoveloraAPI.repository.UpdateUserRoleRepo;

@Service
public class UpdateUserRoleService {

    @Autowired
    private UpdateUserRoleRepo updateUserRoleRepository;

    public String updateUserRole(UpdateUserRoleDTO request) {

        return updateUserRoleRepository.updateUserRole(request);

    }

}