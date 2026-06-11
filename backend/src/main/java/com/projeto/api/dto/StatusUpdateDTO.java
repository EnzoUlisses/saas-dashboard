package com.projeto.api.dto;

import com.projeto.api.entity.StatusEnum;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class StatusUpdateDTO {

    @NotNull
    private StatusEnum status;
}
