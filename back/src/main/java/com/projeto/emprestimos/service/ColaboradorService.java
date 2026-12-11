package com.projeto.emprestimos.service;

import com.projeto.emprestimos.dto.ColaboradorRequest;
import com.projeto.emprestimos.exception.ConflitoException;
import com.projeto.emprestimos.exception.NaoEncontradoException;
import com.projeto.emprestimos.model.Colaborador;
import com.projeto.emprestimos.repository.ColaboradorRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ColaboradorService {

    private final ColaboradorRepository colaboradorRepository;

    public ColaboradorService(ColaboradorRepository colaboradorRepository) {
        this.colaboradorRepository = colaboradorRepository;
    }

    public List<Colaborador> listar() {
        return colaboradorRepository.findAll();
    }

    public Colaborador buscar(Long id) {
        return colaboradorRepository.findById(id)
                .orElseThrow(() -> new NaoEncontradoException("Colaborador não encontrado"));
    }

    public Colaborador cadastrar(ColaboradorRequest request) {
        if (colaboradorRepository.existsByEmail(request.email())) {
            throw new ConflitoException("E-mail já cadastrado");
        }
        // A consulta ao ViaCEP será feita aqui para preencher o endereço.
        return colaboradorRepository.save(
                new Colaborador(request.nome(), request.email(), request.cep(), request.numero()));
    }
}
