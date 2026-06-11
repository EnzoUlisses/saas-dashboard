package com.projeto.api.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "depositos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "projeto")
@EqualsAndHashCode(of = "id")
public class Deposito {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String nome;

    @Column(nullable = false)
    private String responsavel;

    @Column(nullable = false)
    private LocalDateTime dataPrazoIndividual;

    private LocalDateTime dataCheckIn;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private StatusEnum status = StatusEnum.PENDENTE;

    private String labelStatus;

    @Column(precision = 5, scale = 2)
    @Builder.Default
    private BigDecimal pesoProgresso = BigDecimal.ZERO;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "projeto_id", nullable = false)
    private Projeto projeto;
}
