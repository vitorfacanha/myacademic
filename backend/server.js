const express = require('express');
const path = require('path');
const cursosRoutes = require('./routes/cursos');

const app = express();
const PORT = 3000;

app.use(express.json());

// Rotas da API
app.use('/api/cursos', cursosRoutes);

//Disponibilizar o frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Inicialização do servidor
app.listen(PORT, '127.0.0.1', () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});''