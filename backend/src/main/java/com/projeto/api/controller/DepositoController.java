package com.projeto.api.controller;

import com.projeto.api.dto.DepositoDTO;
import com.projeto.api.dto.DepositoRequestDTO;
import com.projeto.api.service.DepositoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/projetos/{projetoId}/depositos")
@RequiredArgsConstructor
public class DepositoController {

    private final DepositoService depositoService;

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<DepositoDTO>> listar(@PathVariable UUID projetoId) {
        return ResponseEntity.ok(depositoService.listarPorProjeto(projetoId));
    }

    @PostMapping
    @PreAuthorize("hasRole('GERENTE')")
    public ResponseEntity<DepositoDTO> criar(
            @PathVariable UUID projetoId,
            @RequestBody DepositoRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(depositoService.criar(projetoId, request));
    }

    // check-in é uma ação de status — qualquer usuário autenticado pode realizar
    @PostMapping("/{depositoId}/check-in")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<DepositoDTO> realizarCheckIn(
            @PathVariable UUID projetoId,
            @PathVariable UUID depositoId) {
        return ResponseEntity.ok(depositoService.realizarCheckIn(projetoId, depositoId));
    }

    @DeleteMapping("/{depositoId}")
    @PreAuthorize("hasRole('GERENTE')")
    public ResponseEntity<Void> deletar(
            @PathVariable UUID projetoId,
            @PathVariable UUID depositoId) {
        depositoService.deletar(projetoId, depositoId);
        return ResponseEntity.noContent().build();
    }
}
