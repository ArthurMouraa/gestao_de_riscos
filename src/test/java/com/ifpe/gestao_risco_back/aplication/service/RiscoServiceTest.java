package com.ifpe.gestao_risco_back.aplication.service;

import com.ifpe.gestao_risco_back.aplication.dto.RiscoReq;
import com.ifpe.gestao_risco_back.aplication.dto.RiscoResp;
import com.ifpe.gestao_risco_back.domain.enums.Categoria;
import com.ifpe.gestao_risco_back.domain.repository.RiscoRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.w3c.dom.Text;

import static org.junit.jupiter.api.Assertions.*;
@ExtendWith(MockitoExtension.class)
class RiscoServiceTest {

    @Mock
    RiscoRepository riscoRepository;

    @InjectMocks
    RiscoService riscoService;

    @Test
    void deveCriarRisco() {

    }

    @Test
    void atualizar() {
    }

    @Test
    void buscarTodos() {
    }

    @Test
    void buscarPorId() {
    }

    @Test
    void deletar() {
    }
}