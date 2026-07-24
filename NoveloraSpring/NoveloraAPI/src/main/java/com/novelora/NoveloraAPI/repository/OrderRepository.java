package com.novelora.NoveloraAPI.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.OrderDTO;

import jakarta.annotation.PostConstruct;

@Repository
public class OrderRepository {

    @Autowired
    private org.springframework.jdbc.core.JdbcTemplate jdbcTemplate;

    private SimpleJdbcCall simpleJdbcCall;

    @PostConstruct
    public void init() {

        simpleJdbcCall = new SimpleJdbcCall(jdbcTemplate)
                .withProcedureName("GetUserOrders")
                .returningResultSet(
                        "orders",
                        BeanPropertyRowMapper.newInstance(OrderDTO.class)
                );
    }

    @SuppressWarnings("unchecked")
    public List<OrderDTO> getUserOrders(Integer userId) {

        var result = simpleJdbcCall.execute(userId);

        return (List<OrderDTO>) result.get("orders");

    }

}