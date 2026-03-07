const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000;

let cacheDolar = null;
let cacheTime = 0;

// Cotação atual
app.get("/dolar", async (req, res) => {

    try {

        const agora = Date.now();

        // usa cache por 60 segundos
        if (cacheDolar && agora - cacheTime < 60000) {
            return res.json(cacheDolar);
        }

        const response = await axios.get(
            "https://economia.awesomeapi.com.br/json/last/USD-BRL"
        );

        const dolar = response.data.USDBRL;

        const resultado = {
            valor: Number(dolar.bid),
            alta: Number(dolar.high),
            baixa: Number(dolar.low),
            data: dolar.create_date
        };

        cacheDolar = resultado;
        cacheTime = agora;

        res.json(resultado);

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
