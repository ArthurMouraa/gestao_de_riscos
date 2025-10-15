package com.ifpe.gestao_risco_back.presentation;

import com.ifpe.gestao_risco_back.aplication.dto.RiscoReq;
import com.ifpe.gestao_risco_back.aplication.dto.RiscoResp;
import com.ifpe.gestao_risco_back.aplication.service.RiscoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api")
public class RiscoController {

    private final RiscoService riscoService;


    public RiscoController(RiscoService riscoService) {
        this.riscoService = riscoService;
    }

    @PostMapping
    public ResponseEntity<Void> criar(@RequestBody RiscoReq dto) {
        riscoService.criar(dto);
        return ResponseEntity.ok().build();
    }


    @PutMapping("/{id}")
    public ResponseEntity<Void> atualizar(@PathVariable String id, @RequestBody RiscoReq dto) {
        riscoService.atualizar(id, dto);
        return ResponseEntity.ok().build();
    }


    @GetMapping
    public ResponseEntity<List<RiscoResp>> buscarTodos() {
        List<RiscoResp> riscos = riscoService.buscarTodos();
        return ResponseEntity.ok(riscos);
    }


    @GetMapping("/{id}")
    public ResponseEntity<RiscoResp> buscarPorId(@PathVariable String id) {
        RiscoResp risco = riscoService.buscarPorId(id);
        return ResponseEntity.ok(risco);
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable String id) {
        riscoService.deletar(id);
        return ResponseEntity.noContent().build();
    }



}
