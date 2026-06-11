package com.projeto.api.dto;

import com.projeto.api.entity.StatusEnum;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class TarefaDTO {
    private UUID id;
    private String titulo;
    private String descricao;
    private StatusEnum status;
    private LocalDateTime dataCriacao;
    private LocalDateTime dataPrazo;
    private UUID projetoId;
    private String projetoNome;
    private UUID responsavelId;
    private String responsavelNome;
}
