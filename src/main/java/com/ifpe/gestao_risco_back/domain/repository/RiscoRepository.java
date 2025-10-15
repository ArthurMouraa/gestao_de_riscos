package com.ifpe.gestao_risco_back.domain.repository;

import com.ifpe.gestao_risco_back.domain.entity.Risco;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface RiscoRepository extends JpaRepository<Risco, String> {
}
