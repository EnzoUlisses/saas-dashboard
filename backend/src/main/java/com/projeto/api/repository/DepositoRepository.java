package com.projeto.api.repository;

import com.projeto.api.entity.Deposito;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface DepositoRepository extends JpaRepository<Deposito, UUID> {
    List<Deposito> findByProjetoId(UUID projetoId);
}
