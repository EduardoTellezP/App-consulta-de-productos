const express = require('express');
const app = express();
const PORT = 3000;

const productosRoutes = require('./routes');

app.use(express.json());
app.use('/api/productos', productosRoutes);

//mensaje de servidor online
app.get('/', (req,res)=> {
    res.send('All systems online')
})

//aca abajo se arranca el servidor(se que // es para escribir sin crear codigo)

app.listen(PORT, ()=> {
    console.log(`servidor corriendo en http://localhost:${PORT}`);
});
