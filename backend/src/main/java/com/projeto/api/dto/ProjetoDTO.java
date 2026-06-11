package com.projeto.api.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
public class ProjetoDTO {
    private UUID id;
    private String nome;
    private LocalDateTime dataInicio;
    private LocalDateTime dataPrazoGlobal;
    private BigDecimal progressoGeral;
    private List<DepositoDTO> depositos;
}
