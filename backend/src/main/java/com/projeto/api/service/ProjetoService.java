package com.projeto.api.service;

import com.projeto.api.dto.DepositoDTO;
import com.projeto.api.dto.ProjetoDTO;
import com.projeto.api.dto.ProjetoRequestDTO;
import com.projeto.api.entity.Deposito;
import com.projeto.api.entity.Projeto;
import com.projeto.api.entity.StatusEnum;
import com.projeto.api.repository.ProjetoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProjetoService {

    private final ProjetoRepository projetoRepository;

    @Transactional(readOnly = true)
    public List<ProjetoDTO> listarTodos() {
        return projetoRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ProjetoDTO buscarPorId(UUID id) {
        Projeto projeto = projetoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Projeto não encontrado: " + id));
        return toDTO(projeto);
    }

    @Transactional
    public ProjetoDTO criar(ProjetoRequestDTO request) {
        Projeto projeto = Projeto.builder()
                .nome(request.getNome())
                .dataInicio(request.getDataInicio())
                .dataPrazoGlobal(request.getDataPrazoGlobal())
                .build();
        return toDTO(projetoRepository.save(projeto));
    }

    public ProjetoDTO toDTO(Projeto projeto) {
        List<Deposito> depositos = projeto.getDepositos();

        long concluidas = depositos.stream()
                .filter(d -> d.getStatus() != StatusEnum.PENDENTE)
                .count();

        BigDecimal progresso = depositos.isEmpty()
                ? BigDecimal.ZERO
                : BigDecimal.valueOf((double) concluidas / depositos.size() * 100)
                        .setScale(2, RoundingMode.HALF_UP);

        ProjetoDTO dto = new ProjetoDTO();
        dto.setId(projeto.getId());
        dto.setNome(projeto.getNome());
        dto.setDataInicio(projeto.getDataInicio());
        dto.setDataPrazoGlobal(projeto.getDataPrazoGlobal());
        dto.setProgressoGeral(progresso);
        dto.setDepositos(depositos.stream()
                .map(this::depositoToDTO)
                .collect(Collectors.toList()));
        return dto;
    }

    private DepositoDTO depositoToDTO(Deposito deposito) {
        DepositoDTO dto = new DepositoDTO();
        dto.setId(deposito.getId());
        dto.setNome(deposito.getNome());
        dto.setResponsavel(deposito.getResponsavel());
        dto.setDataPrazoIndividual(deposito.getDataPrazoIndividual());
        dto.setDataCheckIn(deposito.getDataCheckIn());
        dto.setStatus(deposito.getStatus());
        dto.setLabelStatus(deposito.getLabelStatus());
        dto.setPesoProgresso(deposito.getPesoProgresso());
        return dto;
    }
}
