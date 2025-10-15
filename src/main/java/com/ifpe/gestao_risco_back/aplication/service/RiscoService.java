package com.ifpe.gestao_risco_back.aplication.service;

import com.ifpe.gestao_risco_back.aplication.dto.RiscoReq;
import com.ifpe.gestao_risco_back.aplication.dto.RiscoResp;
import com.ifpe.gestao_risco_back.domain.entity.Risco;
import com.ifpe.gestao_risco_back.domain.repository.RiscoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RiscoService {

    @Autowired
    private RiscoRepository riscoRepository;

    public void criar(RiscoReq dto){
        Risco risco = new Risco();
        risco.setCategoria(dto.categoria());
        risco.setDescricao(dto.descricao());
        risco.setNome(dto.nome());

        riscoRepository.save(risco);
    }

    public void atualizar(String id, RiscoReq dto){
        Risco risco = riscoRepository.findById(id).orElseThrow(() -> new RuntimeException("Usuario nao existente"));

        risco.setNome(dto.nome());
        risco.setCategoria(dto.categoria());
        risco.setDescricao(dto.descricao());

        riscoRepository.save(risco);

    }

    public List<RiscoResp> buscarTodos(){
       List<Risco> riscos = riscoRepository.findAll();

       List<RiscoResp> riscosResp = riscos.stream().map(obj -> new RiscoResp(obj.getId(), obj.getNome(), obj.getCategoria(), obj.getDescricao(), obj.getDataCriacao())).toList();

       return  riscosResp;
    }

    public RiscoResp buscarPorId(String id){
        Risco risco = riscoRepository.findById(id).orElseThrow(() -> new RuntimeException("Risco nao encontrado"));
        return new RiscoResp(risco.getId(), risco.getNome(), risco.getCategoria(), risco.getDescricao(), risco.getDataCriacao());
    }

    public void deletar(String id){
        Risco risco = riscoRepository.findById(id).orElseThrow(() -> new RuntimeException("Risco nao encontrado"));

        riscoRepository.delete(risco);
    }


}
