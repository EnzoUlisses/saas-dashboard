package com.projeto.api.config;

import com.projeto.api.entity.*;
import com.projeto.api.repository.DepositoRepository;
import com.projeto.api.repository.ProjetoRepository;
import com.projeto.api.repository.TarefaRepository;
import com.projeto.api.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.Duration;
import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataLoader implements ApplicationRunner {

    private final ProjetoRepository projetoRepository;
    private final DepositoRepository depositoRepository;
    private final UsuarioRepository usuarioRepository;
    private final TarefaRepository tarefaRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(ApplicationArguments args) {
        Usuario gerente = usuarioRepository.save(Usuario.builder()
                .nome("Carlos Gerente")
                .email("gerente@saas.com")
                .senha(passwordEncoder.encode("gerente123"))
                .role(RoleEnum.ROLE_GERENTE)
                .build());

        usuarioRepository.save(Usuario.builder()
                .nome("Ana Usuária")
                .email("usuario@saas.com")
                .senha(passwordEncoder.encode("usuario123"))
                .role(RoleEnum.ROLE_USUARIO)
                .build());

        log.info("Usuários de teste criados — gerente@saas.com / usuario@saas.com");

        LocalDateTime agora = LocalDateTime.now();

        Projeto projeto = projetoRepository.save(Projeto.builder()
                .nome("Sistema E-commerce")
                .dataInicio(agora.minusDays(10))
                .dataPrazoGlobal(agora.plusDays(20))
                .build());

        LocalDateTime prazoApi = agora.minusHours(5);
        LocalDateTime checkInApi = agora.minusHours(3);
        Duration diffAtrasado = Duration.between(prazoApi, checkInApi);

        depositoRepository.save(Deposito.builder()
                .nome("API de Pagamento")
                .responsavel("João Silva")
                .dataPrazoIndividual(prazoApi)
                .dataCheckIn(checkInApi)
                .status(StatusEnum.ATRASADO)
                .labelStatus("Atrasado em " + diffAtrasado.toHours() + " hora(s) e " + diffAtrasado.toMinutesPart() + " minuto(s)")
                .pesoProgresso(BigDecimal.ZERO)
                .projeto(projeto)
                .build());

        depositoRepository.save(Deposito.builder()
                .nome("Frontend Dashboard")
                .responsavel("Maria Santos")
                .dataPrazoIndividual(agora.plusDays(5))
                .status(StatusEnum.PENDENTE)
                .pesoProgresso(BigDecimal.ZERO)
                .projeto(projeto)
                .build());

        tarefaRepository.save(Tarefa.builder()
                .titulo("Integrar gateway de pagamento")
                .descricao("Implementar integração com Stripe usando o SDK oficial")
                .status(StatusEnum.PENDENTE)
                .dataPrazo(agora.plusDays(7))
                .projeto(projeto)
                .responsavel(gerente)
                .build());

        log.info("Dados de teste carregados: projeto '{}', 2 depósitos e 1 tarefa", projeto.getNome());
    }
}
