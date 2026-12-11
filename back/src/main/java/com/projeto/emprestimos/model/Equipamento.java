package com.projeto.emprestimos.model;

import com.projeto.emprestimos.exception.ConflitoException;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Equipamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String patrimonio;

    @Column(nullable = false)
    private String nome;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TipoEquipamento tipo;

    @Column(nullable = false)
    private boolean disponivel = true;

    protected Equipamento() {
    }

    public Equipamento(String patrimonio, String nome, TipoEquipamento tipo) {
        this.patrimonio = patrimonio;
        this.nome = nome;
        this.tipo = tipo;
        this.disponivel = true;
    }

    public void emprestar() {
        if (!disponivel) {
            throw new ConflitoException("Equipamento indisponível");
        }
        disponivel = false;
    }

    public void devolver() {
        disponivel = true;
    }

    public void atualizar(String nome, TipoEquipamento tipo) {
        this.nome = nome;
        this.tipo = tipo;
    }

    public Long getId() {
        return id;
    }

    public String getPatrimonio() {
        return patrimonio;
    }

    public String getNome() {
        return nome;
    }

    public TipoEquipamento getTipo() {
        return tipo;
    }

    public boolean isDisponivel() {
        return disponivel;
    }
}
