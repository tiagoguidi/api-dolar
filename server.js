const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000;

// Cotação atual
app.get("/dolar", async (req, res) => {
    try {
        const response = await axios.get(
            "https://economia.awesomeapi.com.br/json/last/USD-BRL"
        );

        const dolar = response.data.USDBRL;

        res.json({
            valor: dolar.bid,
            alta: dolar.high,
            baixa: dolar.low,
            data: dolar.create_date
        });

    } catch (error) {
        res.status(500).json({ erro: "Erro ao buscar o dólar" });
    }
});

// Histórico para gráfico
app.get("/dolar-historico", async (req, res) => {
    try {
        const response = await axios.get(
            "https://economia.awesomeapi.com.br/json/daily/USD-BRL/60"
        );

        const dados = response.data.reverse();

        const formatado = dados.map(item => ({
            data: item.datetime,
            valor: parseFloat(item.bid)
        }));

        res.json(formatado);

    } catch (error) {
        res.status(500).json({ erro: "Erro ao buscar histórico" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);

});
