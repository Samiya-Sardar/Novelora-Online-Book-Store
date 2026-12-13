package com.novelora.NoveloraAPI.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.OrderDTO;
import com.novelora.NoveloraAPI.repository.OrderRepository;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    public List<OrderDTO> getUserOrders(Integer userId) {

        return orderRepository.getUserOrders(userId);

    }

    public List<OrderDTO> getAdminOrders() {
        return orderRepository.getAdminOrders();
    }

    public String updateOrderStatus(Integer orderId, Integer orderStatus) {
        return orderRepository.updateOrderStatus(orderId, orderStatus);
    }

}
