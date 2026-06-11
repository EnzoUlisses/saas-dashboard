package com.projeto.api.entity;

public enum StatusEnum {

    PENDENTE("Pendente"),
    NO_PRAZO("Entregue no Prazo"),
    ATRASADO("Atrasado"),
    CONCLUIDO("Concluído");

    private final String label;

    StatusEnum(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
