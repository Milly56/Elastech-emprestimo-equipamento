package com.projeto.emprestimos.model;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.projeto.emprestimos.exception.ConflitoException;
import java.time.LocalDate;
import org.junit.jupiter.api.Test;

class EmprestimoTest {

    private Equipamento criarEquipamento() {
        return new Equipamento("NB-001", "Notebook Dell", TipoEquipamento.NOTEBOOK);
    }

    private Colaborador criarColaborador() {
        return new Colaborador("Ana", "ana@empresa.com", "01310100", "10");
    }

    @Test
    void criarEmprestimoDefineDataEPrevisaoDeDevolucaoEmQuatorzeDias() {
        LocalDate hoje = LocalDate.of(2026, 11, 14);
        Emprestimo emprestimo = new Emprestimo(criarEquipamento(), criarColaborador(), hoje);

        assertEquals(LocalDate.of(2026, 11, 14), emprestimo.getDataEmprestimo());
        assertEquals(LocalDate.of(2026, 11, 28), emprestimo.getDataPrevistaDevolucao());
    }

    @Test
    void devolverEmprestimoAbertoGravaDataDeDevolucao() {
        Emprestimo emprestimo = new Emprestimo(
                criarEquipamento(), criarColaborador(), LocalDate.of(2026, 11, 14));

        emprestimo.devolver(LocalDate.of(2026, 11, 20));

        assertEquals(LocalDate.of(2026, 11, 20), emprestimo.getDataDevolucao());
    }

    @Test
    void devolverEmprestimoDuasVezesLancaExcecao() {
        Emprestimo emprestimo = new Emprestimo(
                criarEquipamento(), criarColaborador(), LocalDate.of(2026, 11, 14));
        emprestimo.devolver(LocalDate.of(2026, 11, 20));

        assertThrows(
                ConflitoException.class,
                () -> emprestimo.devolver(LocalDate.of(2026, 11, 21)));
    }

    @Test
    void emprestimoNaoDevolvidoComPrazoVencidoEstaAtrasado() {
        Emprestimo emprestimo = new Emprestimo(
                criarEquipamento(), criarColaborador(), LocalDate.of(2026, 10, 27));

        assertTrue(emprestimo.estaAtrasadoEm(LocalDate.of(2026, 11, 14)));
    }

    @Test
    void emprestimoAntesDoPrazoNaoEstaAtrasado() {
        Emprestimo emprestimo = new Emprestimo(
                criarEquipamento(), criarColaborador(), LocalDate.of(2026, 11, 6));

        assertFalse(emprestimo.estaAtrasadoEm(LocalDate.of(2026, 11, 14)));
    }

    @Test
    void emprestimoDevolvidoNaoEstaAtrasado() {
        Emprestimo emprestimo = new Emprestimo(
                criarEquipamento(), criarColaborador(), LocalDate.of(2026, 10, 27));
        emprestimo.devolver(LocalDate.of(2026, 11, 12));

        assertFalse(emprestimo.estaAtrasadoEm(LocalDate.of(2026, 11, 14)));
    }

    @Test
    void emprestimoNoDiaDoPrazoNaoEstaAtrasado() {
        Emprestimo emprestimo = new Emprestimo(
                criarEquipamento(), criarColaborador(), LocalDate.of(2026, 10, 31));

        assertFalse(emprestimo.estaAtrasadoEm(LocalDate.of(2026, 11, 14)));
    }
}
