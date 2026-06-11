package com.projeto.api.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ProjetoRequestDTO {
    private String nome;
    private LocalDateTime dataInicio;
    private LocalDateTime dataPrazoGlobal;
}
