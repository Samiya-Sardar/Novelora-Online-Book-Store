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

                        new SqlParameter("p_address_id", Types.INTEGER),

                        new SqlParameter("p_email", Types.VARCHAR),

                        new SqlParameter("p_phone", Types.VARCHAR),

                        new SqlParameter("p_payment_method", Types.VARCHAR),

                        new SqlParameter("p_subtotal", Types.DOUBLE),

                        new SqlParameter("p_shipping_charges", Types.DOUBLE),

                        new SqlParameter("p_offers_used", Types.TINYINT),

                        new SqlParameter("p_offer_code", Types.VARCHAR),

                        new SqlParameter("p_total_amount", Types.DOUBLE)

                );

        Map<String, Object> result = jdbcCall.execute(

                request.getUserId(),

                request.getAddressId(),

                request.getEmail(),

                request.getPhone(),

                request.getPaymentMethod(),

                request.getSubtotal(),

                request.getShippingCharge(),

                request.getOffersUsed() == null ? 0 : request.getOffersUsed(),

                request.getOfferCode(),

                request.getTotalAmount()

        );

        request.setMessage("SUCCESS");

        return request;

    }

}
