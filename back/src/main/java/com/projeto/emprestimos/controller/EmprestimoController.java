package com.projeto.emprestimos.controller;

import com.projeto.emprestimos.dto.EmprestimoRequest;
import com.projeto.emprestimos.dto.EmprestimoResponse;
import com.projeto.emprestimos.service.EmprestimoService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/emprestimos")
public class EmprestimoController {

    private final EmprestimoService emprestimoService;

    public EmprestimoController(EmprestimoService emprestimoService) {
        this.emprestimoService = emprestimoService;
    }

    @PostMapping
    public ResponseEntity<EmprestimoResponse> emprestar(
            @Valid @RequestBody EmprestimoRequest request) {
        EmprestimoResponse resposta = EmprestimoResponse.de(emprestimoService.emprestar(request));
        return ResponseEntity.status(HttpStatus.CREATED).body(resposta);
    }

    @GetMapping
    public List<EmprestimoResponse> listar(
            @RequestParam(required = false) Boolean atrasados) {
        return emprestimoService.listar(atrasados).stream()
                .map(EmprestimoResponse::de)
                .toList();
    }

    @GetMapping("/{id}")
    public EmprestimoResponse buscar(@PathVariable Long id) {
        return EmprestimoResponse.de(emprestimoService.buscar(id));
    }

    @PutMapping("/{id}/devolucao")
    public EmprestimoResponse devolver(@PathVariable Long id) {
        return EmprestimoResponse.de(emprestimoService.devolver(id));
    }
}
