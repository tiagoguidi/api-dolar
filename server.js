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

        if (!response.data || !response.data.USDBRL) {
            return res.status(500).json({ erro: "Resposta inválida da API" });
        }

        const dolar = response.data.USDBRL;

        res.json({
            valor: Number(dolar.bid),
            alta: Number(dolar.high),
            baixa: Number(dolar.low),
            data: dolar.create_date
        });

    } catch (error) {

        console.log("ERRO API:", error.message);

        res.status(500).json({
            erro: "Erro ao buscar dolar",
            detalhe: error.message
        });

    }
});

// Histórico
app.get("/dolar-historico", async (req, res) => {

    try {

        const response = await axios.get(
            "https://economia.awesomeapi.com.br/json/daily/USD-BRL/60"
        );

        const dados = response.data.reverse();

        const resultado = dados.map(item => ({
            data: item.datetime,
            valor: Number(item.bid)
        }));

        res.json(resultado);

    } catch (error) {

        console.log("ERRO HISTORICO:", error.message);

        res.status(500).json({
            erro: "Erro ao buscar historico",
            detalhe: error.message
        });

    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
