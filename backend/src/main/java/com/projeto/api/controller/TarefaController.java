package com.projeto.api.controller;

import com.projeto.api.dto.StatusUpdateDTO;
import com.projeto.api.dto.TarefaDTO;
import com.projeto.api.dto.TarefaRequestDTO;
import com.projeto.api.service.TarefaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/tarefas")
@RequiredArgsConstructor
public class TarefaController {

    private final TarefaService tarefaService;

    // ─── Leitura — qualquer usuário autenticado ───────────────────────────────

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<TarefaDTO>> listarTodas() {
        return ResponseEntity.ok(tarefaService.listarTodas());
    }

    @GetMapping("/projeto/{projetoId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<TarefaDTO>> listarPorProjeto(@PathVariable UUID projetoId) {
        return ResponseEntity.ok(tarefaService.listarPorProjeto(projetoId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<TarefaDTO> buscarPorId(@PathVariable UUID id) {
        return ResponseEntity.ok(tarefaService.buscarPorId(id));
    }

    // ─── Mutação — exclusivo GERENTE ─────────────────────────────────────────

    @PostMapping
    @PreAuthorize("hasRole('GERENTE')")
    public ResponseEntity<TarefaDTO> criar(@RequestBody @Valid TarefaRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(tarefaService.criar(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('GERENTE')")
    public ResponseEntity<TarefaDTO> atualizar(
            @PathVariable UUID id,
            @RequestBody @Valid TarefaRequestDTO request) {
        return ResponseEntity.ok(tarefaService.atualizar(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('GERENTE')")
    public ResponseEntity<Void> deletar(@PathVariable UUID id) {
        tarefaService.deletar(id);
        return ResponseEntity.noContent().build();
    }

    // ─── Atualização de status — autenticado (USUARIO restrito ao CONCLUIDO) ─

    @PatchMapping("/{id}/status")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<TarefaDTO> atualizarStatus(
            @PathVariable UUID id,
            @RequestBody @Valid StatusUpdateDTO request,
            Authentication auth) {
        return ResponseEntity.ok(tarefaService.atualizarStatus(id, request, auth));
    }
}
