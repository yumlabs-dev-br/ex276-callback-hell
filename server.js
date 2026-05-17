const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());

// BUG: callback hell — 4 níveis de callbacks aninhados
app.get('/relatorio/:id', (req, res) => {
  fs.readFile('./config.json', 'utf8', (err, config) => {
    if (err) {
      res.status(500).json({ erro: 'Config não encontrada' });
      return;
    }
    const cfg = JSON.parse(config);
    fs.readFile('./usuarios.json', 'utf8', (err2, dados) => {
      if (err2) {
        res.status(500).json({ erro: 'Dados não encontrados' });
        return;
      }
      const usuarios = JSON.parse(dados);
      const usuario = usuarios.find(u => u.id === +req.params.id);
      if (!usuario) {
        res.status(404).json({ erro: 'Usuário não encontrado' });
        return;
      }
      fs.writeFile('./log.txt', 'acesso ' + req.params.id + '\n', { flag: 'a' }, (err3) => {
        if (err3) {
          console.error('log falhou'); // apenas loga, não falha
        }
        res.json({ usuario, config: cfg.versao });
      });
    });
  });
});

app.listen(3000);
