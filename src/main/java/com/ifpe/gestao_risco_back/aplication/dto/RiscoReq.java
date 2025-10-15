package com.ifpe.gestao_risco_back.aplication.dto;

import com.ifpe.gestao_risco_back.domain.enums.Categoria;
import org.w3c.dom.Text;

public record RiscoReq(String nome, Categoria categoria, String descricao){
}
