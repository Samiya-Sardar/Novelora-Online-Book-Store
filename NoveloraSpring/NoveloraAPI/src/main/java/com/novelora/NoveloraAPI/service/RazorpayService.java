package com.novelora.NoveloraAPI.service;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.novelora.NoveloraAPI.dto.RazorpayOrderRequest;
import com.novelora.NoveloraAPI.dto.RazorpayOrderResponse;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;

@Service
public class RazorpayService {

    @Value("${razorpay.key.id}")
    private String keyId;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    public RazorpayOrderResponse createOrder(RazorpayOrderRequest request) {

        try {

            RazorpayClient client =
                    new RazorpayClient(keyId, keySecret);

            JSONObject options = new JSONObject();

            options.put("amount",
                    request.getAmount() * 100);

            options.put("currency", "INR");

            options.put("receipt",
                    "NOVELORA_" + System.currentTimeMillis());

            Order order = client.orders.create(options);

            RazorpayOrderResponse response =
                    new RazorpayOrderResponse();

            response.setOrderId(order.get("id"));

            response.setAmount(request.getAmount());

            response.setCurrency("INR");

            response.setKey(keyId);

            return response;

        }
        catch (Exception e) {

            throw new RuntimeException(e);

        }

    }

}