package com.projeto.api.service;

import com.projeto.api.dto.StatusUpdateDTO;
import com.projeto.api.dto.TarefaDTO;
import com.projeto.api.dto.TarefaRequestDTO;
import com.projeto.api.entity.*;
import com.projeto.api.repository.ProjetoRepository;
import com.projeto.api.repository.TarefaRepository;
import com.projeto.api.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TarefaService {

    private final TarefaRepository tarefaRepository;
    private final ProjetoRepository projetoRepository;
    private final UsuarioRepository usuarioRepository;

    @Transactional(readOnly = true)
    public List<TarefaDTO> listarTodas() {
        return tarefaRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<TarefaDTO> listarPorProjeto(UUID projetoId) {
        return tarefaRepository.findByProjetoId(projetoId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public TarefaDTO buscarPorId(UUID id) {
        return toDTO(buscarEntidade(id));
    }

    @Transactional
    public TarefaDTO criar(TarefaRequestDTO request) {
        Projeto projeto = projetoRepository.findById(request.getProjetoId())
                .orElseThrow(() -> new RuntimeException("Projeto não encontrado: " + request.getProjetoId()));

        Usuario responsavel = null;
        if (request.getResponsavelId() != null) {
            responsavel = usuarioRepository.findById(request.getResponsavelId())
                    .orElseThrow(() -> new RuntimeException("Usuário não encontrado: " + request.getResponsavelId()));
        }

        Tarefa tarefa = Tarefa.builder()
                .titulo(request.getTitulo())
                .descricao(request.getDescricao())
                .dataPrazo(request.getDataPrazo())
                .projeto(projeto)
                .responsavel(responsavel)
                .build();

        return toDTO(tarefaRepository.save(tarefa));
    }

    @Transactional
    public TarefaDTO atualizar(UUID id, TarefaRequestDTO request) {
        Tarefa tarefa = buscarEntidade(id);

        Projeto projeto = projetoRepository.findById(request.getProjetoId())
                .orElseThrow(() -> new RuntimeException("Projeto não encontrado: " + request.getProjetoId()));

        tarefa.setTitulo(request.getTitulo());
        tarefa.setDescricao(request.getDescricao());
        tarefa.setDataPrazo(request.getDataPrazo());
        tarefa.setProjeto(projeto);

        if (request.getResponsavelId() != null) {
            Usuario responsavel = usuarioRepository.findById(request.getResponsavelId())
                    .orElseThrow(() -> new RuntimeException("Usuário não encontrado: " + request.getResponsavelId()));
            tarefa.setResponsavel(responsavel);
        }

        return toDTO(tarefaRepository.save(tarefa));
    }

    @Transactional
    public TarefaDTO atualizarStatus(UUID id, StatusUpdateDTO request, Authentication auth) {
        Tarefa tarefa = buscarEntidade(id);
        Usuario usuario = (Usuario) auth.getPrincipal();

        // ROLE_USUARIO só pode marcar como CONCLUIDO
        if (usuario.getRole() == RoleEnum.ROLE_USUARIO
                && request.getStatus() != StatusEnum.CONCLUIDO) {
            throw new AccessDeniedException(
                    "Usuário comum só pode marcar tarefas como CONCLUIDO.");
        }

        tarefa.setStatus(request.getStatus());
        return toDTO(tarefaRepository.save(tarefa));
    }

    @Transactional
    public void deletar(UUID id) {
        tarefaRepository.delete(buscarEntidade(id));
    }

    private Tarefa buscarEntidade(UUID id) {
        return tarefaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tarefa não encontrada: " + id));
    }

    private TarefaDTO toDTO(Tarefa tarefa) {
        TarefaDTO dto = new TarefaDTO();
        dto.setId(tarefa.getId());
        dto.setTitulo(tarefa.getTitulo());
        dto.setDescricao(tarefa.getDescricao());
        dto.setStatus(tarefa.getStatus());
        dto.setDataCriacao(tarefa.getDataCriacao());
        dto.setDataPrazo(tarefa.getDataPrazo());
        dto.setProjetoId(tarefa.getProjeto().getId());
        dto.setProjetoNome(tarefa.getProjeto().getNome());
        if (tarefa.getResponsavel() != null) {
            dto.setResponsavelId(tarefa.getResponsavel().getId());
            dto.setResponsavelNome(tarefa.getResponsavel().getNome());
        }
        return dto;
    }
}
