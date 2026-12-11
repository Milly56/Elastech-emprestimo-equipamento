package com.projeto.emprestimos.model;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.projeto.emprestimos.exception.ConflitoException;
import org.junit.jupiter.api.Test;

class EquipamentoTest {

    @Test
    void emprestarEquipamentoDisponivelDeixaIndisponivel() {
        Equipamento equipamento = new Equipamento("NB-001", "Notebook Dell", TipoEquipamento.NOTEBOOK);

        equipamento.emprestar();

        assertFalse(equipamento.isDisponivel());
    }

    @Test
    void emprestarEquipamentoIndisponivelLancaExcecao() {
        Equipamento equipamento = new Equipamento("NB-001", "Notebook Dell", TipoEquipamento.NOTEBOOK);
        equipamento.emprestar();

        assertThrows(ConflitoException.class, () -> equipamento.emprestar());
    }

    @Test
    void devolverEquipamentoDeixaDisponivel() {
        Equipamento equipamento = new Equipamento("NB-001", "Notebook Dell", TipoEquipamento.NOTEBOOK);
        equipamento.emprestar();

        equipamento.devolver();

        assertTrue(equipamento.isDisponivel());
    }
}
