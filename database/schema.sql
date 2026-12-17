CREATE TABLE cursos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    instituicao VARCHAR(150),
    total_semestres INT NOT NULL CHECK (total_semestres > 0),
    semestre_atual INT NOT NULL DEFAULT 1,
    data_inicio DATE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (semestre_atual BETWEEN 1 AND total_semestres)
);