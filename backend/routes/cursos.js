const express = require('express');
const pool = require('../config/db');

const router = express.Router();

function validarCurso(dados) {
    return (
        typeof dados.nome === 'string' &&
        dados.nome.trim().length > 0 &&
        dados.nome.length <= 100 &&
        Number.isInteger(dados.total_semestres) &&
        dados.total_semestres > 0 &&
        Number.isInteger(dados.semestre_atual) &&
        dados.semestre_atual >= 1 &&
        dados.semestre_atual <= dados.total_semestres
    );
}

router.get('/', async (req, res) => {
    try {
        const resultado = await pool.query(
            'SELECT * FROM cursos ORDER BY id'
        );

        res.json(resultado.rows);

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao consultar os cursos.'
        });
    }
});

router.post('/', async (req, res) => {
    const {
        nome,
        instituicao,
        total_semestres,
        semestre_atual,
        data_inicio
    } = req.body || {};

    if (!validarCurso(req.body || {})) {
        return res.status(400).json({
            mensagem: 'Dados do curso inválidos.'
        });
    }

    try {
        const resultado = await pool.query(
            `INSERT INTO cursos 
            (nome, instituicao, total_semestres, semestre_atual, data_inicio) 
            VALUES ($1, $2, $3, $4, $5) 
            RETURNING *`,
            [
                nome.trim(), 
                instituicao || null,
                total_semestres,
                semestre_atual,
                data_inicio || null
            ]
        );

        res.status(201).json(resultado.rows[0]);

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao cadastrar curso.'
        });
    }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;

    const {
        nome,
        instituicao,
        total_semestres,
        semestre_atual,
        data_inicio
    } = req.body || {};

    if (!validarCurso(req.body || {})) {
        return res.status(400).json({
            mensagem: 'Dados do curso inválidos.'
        });
    }

    try {
        const resultado = await pool.query(
            `UPDATE cursos SET
                nome = $1,
                instituicao = $2,
                total_semestres = $3,
                semestre_atual = $4,
                data_inicio = $5
            WHERE id = $6
            RETURNING *`,
            [
                nome.trim(),
                instituicao || null,
                total_semestres,
                semestre_atual,
                data_inicio || null,
                id
            ]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensagem: 'Curso não encontrado.'
            });
        }

        res.json(resultado.rows[0]);

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao editar curso.'
        });
    }
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const resultado = await pool.query(
            'DELETE FROM cursos WHERE id = $1',
            [id]
        );

        if (resultado.rowCount === 0) {
            return res.status(404).json({
                mensagem: 'Curso não encontrado.'
            });
        }

        res.json({
            mensagem: 'Curso excluído com sucesso.'
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao excluir curso.'
        });
    }
});

module.exports = router;
