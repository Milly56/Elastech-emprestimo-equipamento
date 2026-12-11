package com.projeto.emprestimos.service;

import com.projeto.emprestimos.dto.EquipamentoRequest;
import com.projeto.emprestimos.exception.ConflitoException;
import com.projeto.emprestimos.exception.NaoEncontradoException;
import com.projeto.emprestimos.model.Equipamento;
import com.projeto.emprestimos.model.TipoEquipamento;
import com.projeto.emprestimos.repository.EmprestimoRepository;
import com.projeto.emprestimos.repository.EquipamentoRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class EquipamentoService {

    private final EquipamentoRepository equipamentoRepository;
    private final EmprestimoRepository emprestimoRepository;

    public EquipamentoService(
            EquipamentoRepository equipamentoRepository,
            EmprestimoRepository emprestimoRepository) {
        this.equipamentoRepository = equipamentoRepository;
        this.emprestimoRepository = emprestimoRepository;
    }

    public List<Equipamento> listar(TipoEquipamento tipo, Boolean disponivel) {
        if (tipo != null && disponivel != null) {
            return equipamentoRepository.findByTipoAndDisponivel(tipo, disponivel);
        }
        if (tipo != null) {
            return equipamentoRepository.findByTipo(tipo);
        }
        if (disponivel != null) {
            return equipamentoRepository.findByDisponivel(disponivel);
        }
        return equipamentoRepository.findAll();
    }

    public Equipamento buscar(Long id) {
        return equipamentoRepository.findById(id)
                .orElseThrow(() -> new NaoEncontradoException("Equipamento não encontrado"));
    }

    public Equipamento cadastrar(EquipamentoRequest request) {
        if (equipamentoRepository.existsByPatrimonio(request.patrimonio())) {
            throw new ConflitoException("Patrimônio já cadastrado");
        }
        return equipamentoRepository.save(
                new Equipamento(request.patrimonio(), request.nome(), request.tipo()));
    }

    public Equipamento atualizar(Long id, EquipamentoRequest request) {
        Equipamento equipamento = buscar(id);
        equipamento.atualizar(request.nome(), request.tipo());
        return equipamentoRepository.save(equipamento);
    }

    public void remover(Long id) {
        Equipamento equipamento = buscar(id);
        if (emprestimoRepository.existsByEquipamentoId(id)) {
            throw new ConflitoException("Equipamento tem empréstimos registrados");
        }
        equipamentoRepository.delete(equipamento);
    }
}
