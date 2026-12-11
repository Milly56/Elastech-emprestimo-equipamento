package com.projeto.emprestimos.controller;

import com.projeto.emprestimos.dto.ColaboradorRequest;
import com.projeto.emprestimos.dto.EmprestimoResponse;
import com.projeto.emprestimos.model.Colaborador;
import com.projeto.emprestimos.service.ColaboradorService;
import com.projeto.emprestimos.service.EmprestimoService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/colaboradores")
public class ColaboradorController {

    private final ColaboradorService colaboradorService;
    private final EmprestimoService emprestimoService;

    public ColaboradorController(
            ColaboradorService colaboradorService, EmprestimoService emprestimoService) {
        this.colaboradorService = colaboradorService;
        this.emprestimoService = emprestimoService;
    }

    @GetMapping
    public List<Colaborador> listar() {
        return colaboradorService.listar();
    }

    @GetMapping("/{id}")
    public Colaborador buscar(@PathVariable Long id) {
        return colaboradorService.buscar(id);
    }

    @PostMapping
    public ResponseEntity<Colaborador> cadastrar(
            @Valid @RequestBody ColaboradorRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(colaboradorService.cadastrar(request));
    }

    @GetMapping("/{id}/emprestimos")
    public List<EmprestimoResponse> listarEmprestimos(@PathVariable Long id) {
        return emprestimoService.listarDoColaborador(id).stream()
                .map(EmprestimoResponse::de)
                .toList();
    }
}
