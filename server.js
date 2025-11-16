const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Servir archivos estáticos

app.post('/api/buscar', async (req, res) => {
  try {
    const response = await fetch(
      'https://api.funcionjudicial.gob.ec/EXPEL-CONSULTA-CAUSAS-SERVICE/api/consulta-causas/informacion/buscarCausas?page=1&size=10',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/vnd.api.v1+json',
          'Accept': 'application/vnd.api.v1+json'
        },
        body: JSON.stringify(req.body)
      }
    );

    const data = await response.text();
    res.status(response.status).send(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en puerto ${PORT}`);
});
