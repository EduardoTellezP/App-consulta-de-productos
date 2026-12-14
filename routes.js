const express = require('express');
const router = express.Router();
const productos = require('./data');

// esto es la validacion del servidor router.get('/', (req,res)=> {    res.send('All systems online, productos')})
//req es request y res response

//get

router.get('/', (req,res)=> {
    res.status(200).json(productos);
});

//get por id de productos

router.get('/:id', (req, res) => {

    const id = Number(req.params.id);

    const producto = productos.find(producto => producto.id === id);
//!producto es no producto, es decir que hace si no encuentra producto
    if (!producto) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        });
    }

    res.status(200).json(producto);
});

//post

router.post('/', (req,res) => {
    console.log(req.body);
    const error = validarProducto(req.body);
    if (error) {
        return res.status(400).json({ mensaje: error });
    }
    const nuevoProducto = {
        id: productos.length + 1,
        nombre: req.body.nombre,
        precio: req.body.precio,
        categoria: req.body.categoria
    };
    productos.push(nuevoProducto);
    res.status(201).json(nuevoProducto);
});

//put

router.put('/:id', (req, res) => {

    const id = Number(req.params.id);

    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        });
    }

    const error = validarProducto(req.body);

    if (error) {
        return res.status(400).json({ mensaje: error });
    }

    producto.nombre = req.body.nombre;
    producto.precio = req.body.precio;
    producto.categoria = req.body.categoria;

    res.status(200).json(producto);
});

//delete

router.delete('/:id', (req, res) => {

    const id = Number(req.params.id);

    const indice = productos.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        });
    }

    productos.splice(indice, 1);

    res.status(200).json({
        mensaje: 'Producto eliminado correctamente'
    });
});

// validacion de datos podemos borrar creo

function validarProducto(datos) {
//!datos significa no datos
    if (!datos.nombre || typeof datos.nombre !== 'string') {
        return "El nombre es obligatorio y debe ser texto";
    }

    if (datos.precio === undefined || typeof datos.precio !== 'number' || !Number.isFinite(datos.precio)) {
        return "El precio es obligatorio y debe ser un número";
    }

    if (!datos.categoria || typeof datos.categoria !== 'string') {
        return "La categoría es obligatoria y debe ser texto";
    }

    return null;
};

//exportar
module.exports = router;

