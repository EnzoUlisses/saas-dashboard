package com.projeto.api.dto;

import com.projeto.api.entity.RoleEnum;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponseDTO {
    private String token;
    private String tipo;
    private String email;
    private String nome;
    private RoleEnum role;
}
