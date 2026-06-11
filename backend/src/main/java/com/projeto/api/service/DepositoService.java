package com.projeto.api.service;

import com.projeto.api.dto.DepositoDTO;
import com.projeto.api.dto.DepositoRequestDTO;
import com.projeto.api.entity.Deposito;
import com.projeto.api.entity.Projeto;
import com.projeto.api.entity.StatusEnum;
import com.projeto.api.repository.DepositoRepository;
import com.projeto.api.repository.ProjetoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DepositoService {

    private final DepositoRepository depositoRepository;
    private final ProjetoRepository projetoRepository;

    @Transactional(readOnly = true)
    public List<DepositoDTO> listarPorProjeto(UUID projetoId) {
        return depositoRepository.findByProjetoId(projetoId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public DepositoDTO criar(UUID projetoId, DepositoRequestDTO request) {
        Projeto projeto = projetoRepository.findById(projetoId)
                .orElseThrow(() -> new RuntimeException("Projeto não encontrado: " + projetoId));

        Deposito deposito = Deposito.builder()
                .nome(request.getNome())
                .responsavel(request.getResponsavel())
                .dataPrazoIndividual(request.getDataPrazoIndividual())
                .status(StatusEnum.PENDENTE)
                .pesoProgresso(BigDecimal.ZERO)
                .projeto(projeto)
                .build();

        return toDTO(depositoRepository.save(deposito));
    }

    @Transactional
    public DepositoDTO realizarCheckIn(UUID projetoId, UUID depositoId) {
        Deposito deposito = depositoRepository.findById(depositoId)
                .orElseThrow(() -> new RuntimeException("Depósito não encontrado: " + depositoId));

        LocalDateTime agora = LocalDateTime.now();
        deposito.setDataCheckIn(agora);

        if (!agora.isAfter(deposito.getDataPrazoIndividual())) {
            Duration diff = Duration.between(agora, deposito.getDataPrazoIndividual());
            deposito.setStatus(StatusEnum.NO_PRAZO);
            deposito.setLabelStatus("Entregue com " + diff.toHours() + " hora(s) e " + diff.toMinutesPart() + " minuto(s) de antecedência");
        } else {
            Duration diff = Duration.between(deposito.getDataPrazoIndividual(), agora);
            deposito.setStatus(StatusEnum.ATRASADO);
            deposito.setLabelStatus("Atrasado em " + diff.toHours() + " hora(s) e " + diff.toMinutesPart() + " minuto(s)");
        }

        return toDTO(depositoRepository.save(deposito));
    }

    @Transactional
    public void deletar(UUID projetoId, UUID depositoId) {
        Deposito deposito = depositoRepository.findById(depositoId)
                .orElseThrow(() -> new RuntimeException("Depósito não encontrado: " + depositoId));
        depositoRepository.delete(deposito);
    }

    public DepositoDTO toDTO(Deposito deposito) {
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
