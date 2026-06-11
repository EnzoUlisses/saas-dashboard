package com.projeto.api.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class DepositoRequestDTO {
    private String nome;
    private String responsavel;
    private LocalDateTime dataPrazoIndividual;
}
