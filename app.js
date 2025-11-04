const express = require("express");

const app = express();

const path = require("path");

const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true })); //procesar datos form

app.get("/views/form.ejs", (req,res)=>{
    res.render("form", {
        nombre: "",
        edad: "",
        tipo: "",
        tamaño: "",
        actividadfav: []
    })
});

app.post("/views/form.ejs", (req, res) => {
    const nombre = req.body.nombre;
    const edad = req.body.edad;
    const tipo = req.body.tipo;
    const tamaño = req.body.tamaño;

    let actividadfav = req.body.actividadfav || [];
    if (!Array.isArray(actividadfav)) { 
        actividadfav = [actividadfav]; 
    }

    let errores=[];

    if (!nombre || nombre.trim().length < 2) {
        errores.push("El nombre tiene que tener mínimo 2 caracteres.");
    }

    if (!edad || +edad >= 0) {
        errores.push("La mascota no puede tener menos de 0 años");
    }

    if (errores.length) {
        return res
        .status(400)
        .render("form", { nombre, edad, tipo, tamaño, actividadfav, errores });
    }

    res.render("resultado", {
        nombre, edad, tipo, tamaño, actividadfav
    });
});

app.listen(PORT, () =>{
    console.log(`Servidor escuchando en: http://localhost:${PORT}`)
});