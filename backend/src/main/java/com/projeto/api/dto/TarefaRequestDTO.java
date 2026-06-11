package com.projeto.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class TarefaRequestDTO {

    @NotBlank
    private String titulo;

    private String descricao;

    @NotNull
    private UUID projetoId;

    private UUID responsavelId;

    private LocalDateTime dataPrazo;
}
