package com.novelora.NoveloraAPI.repository;

import java.sql.Types;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SqlParameter;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import com.novelora.NoveloraAPI.dto.PlaceOrderDTO;

@Repository
public class PlaceOrderRepository {

    @Autowired
    JdbcTemplate jdbcTemplate;

    public PlaceOrderDTO placeOrder(PlaceOrderDTO request) {

        SimpleJdbcCall jdbcCall = new SimpleJdbcCall(jdbcTemplate)
                .withProcedureName("PlaceOrder")
                .declareParameters(

                        new SqlParameter("p_user_id", Types.INTEGER),

                        new SqlParameter("p_full_name", Types.VARCHAR),

                        new SqlParameter("p_email", Types.VARCHAR),

                        new SqlParameter("p_phone", Types.VARCHAR),

                        new SqlParameter("p_house_no", Types.VARCHAR),

                        new SqlParameter("p_street", Types.VARCHAR),

                        new SqlParameter("p_city", Types.VARCHAR),

                        new SqlParameter("p_state", Types.VARCHAR),

                        new SqlParameter("p_pincode", Types.VARCHAR),

                        new SqlParameter("p_payment_method", Types.VARCHAR),

                        new SqlParameter("p_subtotal", Types.DOUBLE),

                        new SqlParameter("p_shipping_charge", Types.DOUBLE),

                        new SqlParameter("p_total_amount", Types.DOUBLE)

                );

        Map<String, Object> result = jdbcCall.execute(

                request.getUserId(),

                request.getFullName(),

                request.getEmail(),

                request.getPhone(),

                request.getHouseNo(),

                request.getStreet(),

                request.getCity(),

                request.getState(),

                request.getPincode(),

                request.getPaymentMethod(),

                request.getSubtotal(),

                request.getShippingCharge(),

                request.getTotalAmount()

        );

        request.setMessage("SUCCESS");

        return request;

    }

}