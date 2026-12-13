package com.novelora.NoveloraAPI.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.novelora.NoveloraAPI.dto.OrderDTO;
import com.novelora.NoveloraAPI.dto.UpdateOrderStatusDTO;
import com.novelora.NoveloraAPI.service.OrderService;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "https://novelora.sardarsamiya.com"})
public class OrderController {

    @Autowired
    private OrderService orderService;

    @GetMapping("/orders/{userId}")
    public List<OrderDTO> getUserOrders(@PathVariable Integer userId) {

        return orderService.getUserOrders(userId);

    }

    @GetMapping("/admin/orders")
    public List<OrderDTO> getAdminOrders() {
        return orderService.getAdminOrders();
    }

    @PutMapping("/admin/orders/{orderId}/status")
    public String updateOrderStatus(@PathVariable Integer orderId, @RequestBody UpdateOrderStatusDTO request) {
        return orderService.updateOrderStatus(orderId, request.getOrderStatus());
    }

}
