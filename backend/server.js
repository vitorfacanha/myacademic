const express = require('express');
const cursosRoutes = require('./routes/cursos');

const app = express();
const PORT = 3000;

app.use(express.json());

// Rota principal
app.get('/', (req, res) => {
    res.send('Bem-vindo ao MyAcademic!');
});

// Rotas de cursos
app.use('/api/cursos', cursosRoutes);

// Inicialização do servidor
app.listen(PORT, '127.0.0.1', () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});''