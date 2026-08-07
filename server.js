import express from 'express';

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send(`
        <div>
            <h1>Mini Marketplace</h1>
        </div>
    `);
});

app.get('/productos', (req, res) => {
    res.json([
        {
            id: 1,
            nombre: "Test 1"
        },
        {
            id: 2,
            nombre: "Test 2"
        },
    ])
})

app.get('/productos/:id', (req, res) => {
    const { id } = req.params;
    res.send(`El producto es: ${id}`)
})

app.get('/usuarios', (req, res) => {
    res.json([
        {
            id: 1,
            nombre: "admin",
            rol: "admin"
        },
        {
            id: 2,
            nombre: "Usuario 2",
            rol: "usuario"
        },
    ])
})

app.get('/categorias', (req, res) => {
    res.json([
        {
            id: 1,
            nombre: "hardware"
        },
        {
            id: 2,
            nombre: "software"
        },
    ])
})

app.get('/empresa', (req, res) => {
    res.json([
        {
            nombre: "Mini Marketplace",
            version: "1.0.0"
        }
    ])
})

app.get('/buscar', (req, res) => {
    const { categoria } = req.query;
    res.send(`Buscaste por.. ${categoria}`)
})//http://localhost:3000/buscar?categoria=frutosSecos

app.listen(PORT, () => {
    console.log(`abierto puerto: ${PORT}`);
});