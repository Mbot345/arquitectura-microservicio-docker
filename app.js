const express = require("express");

const app = express();

app.get("/hello", (req, res) => {

    const name = req.query.name || "Usuario";

    res.json({
        message: `Hola ${name} desde Docker`
    });

});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor activo en puerto ${PORT}`);
});