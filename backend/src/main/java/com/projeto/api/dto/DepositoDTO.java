package com.projeto.api.dto;

import com.projeto.api.entity.StatusEnum;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class DepositoDTO {
    private UUID id;
    private String nome;
    private String responsavel;
    private LocalDateTime dataPrazoIndividual;
    private LocalDateTime dataCheckIn;
    private StatusEnum status;
    private String labelStatus;
    private BigDecimal pesoProgresso;
}
