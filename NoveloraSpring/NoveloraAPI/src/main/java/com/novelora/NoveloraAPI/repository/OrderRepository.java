package com.novelora.NoveloraAPI.repository;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.SqlOutParameter;
import org.springframework.jdbc.core.SqlParameter;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.OrderDTO;

import jakarta.annotation.PostConstruct;
import java.sql.Types;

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

    @SuppressWarnings("unchecked")
    public List<OrderDTO> getAdminOrders() {
        SimpleJdbcCall call = new SimpleJdbcCall(jdbcTemplate)
                .withProcedureName("GetAdminOrders")
                .returningResultSet("orders", BeanPropertyRowMapper.newInstance(OrderDTO.class));
        Map<String, Object> result = call.execute();
        return (List<OrderDTO>) result.get("orders");
    }

    public String updateOrderStatus(Integer orderId, Integer orderStatus) {
        SimpleJdbcCall call = new SimpleJdbcCall(jdbcTemplate)
                .withProcedureName("UpdateOrderStatus")
                .declareParameters(
                        new SqlParameter("p_order_id", Types.INTEGER),
                        new SqlParameter("p_order_status", Types.TINYINT),
                        new SqlOutParameter("p_message", Types.VARCHAR));
        Map<String, Object> result = call.execute(new MapSqlParameterSource()
                .addValue("p_order_id", orderId)
                .addValue("p_order_status", orderStatus));
        return String.valueOf(result.get("p_message"));
    }

}
