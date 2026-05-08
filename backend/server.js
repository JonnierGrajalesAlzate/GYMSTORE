const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();

// MIDDLEWARES

app.use(cors());
app.use(express.json());

// CONEXION SQLITE

const db = new sqlite3.Database(
    "./database/tienda.db",
    (err) => {

        if(err){
            console.log(err.message);
        }

        console.log("Base de datos conectada");
    }
);

// =========================
// TABLA PRODUCTOS
// =========================

db.run(`
CREATE TABLE IF NOT EXISTS productos(

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    nombre TEXT NOT NULL,

    precio REAL NOT NULL,

    descripcion TEXT,

    imagen TEXT
)
`);

// =========================
// TABLA USUARIOS
// =========================

db.run(`
CREATE TABLE IF NOT EXISTS usuarios(

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    nombre TEXT NOT NULL,

    ocupacion TEXT NOT NULL,

    email TEXT UNIQUE NOT NULL,

    password TEXT NOT NULL
)
`);

// =========================
// INSERTAR PRODUCTOS
// =========================
db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Banco de Pecho',
450000,
'Banco profesional ajustable para entrenamiento.',
'https://images.unsplash.com/photo-1518611012118-696072aa579a'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Banco de Pecho'
)
`);

db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Cuerda para Saltar',
35000,
'Cuerda profesional de velocidad para cardio.',
'https://images.unsplash.com/photo-1517838277536-f5f99be501cd'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Cuerda para Saltar'
)
`);

db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Guantes Gym',
55000,
'Guantes acolchados para levantamiento de peso.',
'https://images.unsplash.com/photo-1517836357463-d25dfeac3438'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Guantes Gym'
)
`);

db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Pesas Rusas',
210000,
'Kettlebells de alta resistencia para entrenamiento funcional.',
'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Pesas Rusas'
)
`);

db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Rack de Sentadillas',
890000,
'Rack profesional reforzado para gimnasio.',
'https://images.unsplash.com/photo-1534438327276-14e5300c3a48'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Rack de Sentadillas'
)
`);

db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Bandas Elásticas',
45000,
'Bandas de resistencia para entrenamiento completo.',
'https://images.unsplash.com/photo-1599058917212-d750089bc07e'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Bandas Elásticas'
)
`);

db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Chaleco de Peso',
280000,
'Chaleco ajustable para entrenamiento avanzado.',
'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Chaleco de Peso'
)
`);

db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Proteína Whey',
320000,
'Suplemento proteico premium para recuperación muscular.',
'https://images.unsplash.com/photo-1579722821273-0f6c8d44362f'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Proteína Whey'
)
`);

db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Bicicleta Estática',
1250000,
'Bicicleta de spinning profesional.',
'https://images.unsplash.com/photo-1517836357463-d25dfeac3438'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Bicicleta Estática'
)
`);

db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Tapete Yoga',
70000,
'Tapete antideslizante para yoga y estiramiento.',
'https://images.unsplash.com/photo-1506126613408-eca07ce68773'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Tapete Yoga'
)
`);
db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Mancuernas Pro',
120000,
'Mancuernas profesionales para entrenamiento de fuerza.',
'https://images.unsplash.com/photo-1517836357463-d25dfeac3438'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Mancuernas Pro'
)
`);

db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Barra Olímpica',
350000,
'Barra resistente ideal para powerlifting.',
'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Barra Olímpica'
)
`);

db.run(`
INSERT INTO productos
(nombre, precio, descripcion, imagen)

SELECT
'Discos de Peso',
180000,
'Discos olímpicos de alta resistencia.',
'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b'

WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE nombre = 'Discos de Peso'
)
`);

// =========================
// RUTA PRINCIPAL
// =========================

app.get("/", (req, res) => {

    res.send("Servidor funcionando");
});

// =========================
// OBTENER PRODUCTOS
// =========================

app.get("/productos", (req, res) => {

    db.all(
        "SELECT * FROM productos",
        [],
        (err, rows) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json(rows);
        }
    );
});

// =========================
// INSERTAR PRODUCTO
// =========================

app.post("/productos", (req, res) => {

    const {
        nombre,
        precio,
        descripcion,
        imagen
    } = req.body;

    db.run(
        `
        INSERT INTO productos
        (nombre, precio, descripcion, imagen)

        VALUES (?, ?, ?, ?)
        `,
        [
            nombre,
            precio,
            descripcion,
            imagen
        ],

        function(err){

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                mensaje: "Producto agregado correctamente",
                id: this.lastID
            });
        }
    );
});

// =========================
// ELIMINAR PRODUCTO
// =========================

app.delete("/productos/:id", (req, res) => {

    const { id } = req.params;

    db.run(
        "DELETE FROM productos WHERE id = ?",
        [id],

        function(err){

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                mensaje: "Producto eliminado"
            });
        }
    );
});

// =========================
// ACTUALIZAR PRODUCTO
// =========================

app.put("/productos/:id", (req, res) => {

    const { id } = req.params;

    const {
        nombre,
        precio,
        descripcion,
        imagen
    } = req.body;

    db.run(
        `
        UPDATE productos

        SET
        nombre = ?,
        precio = ?,
        descripcion = ?,
        imagen = ?

        WHERE id = ?
        `,
        [
            nombre,
            precio,
            descripcion,
            imagen,
            id
        ],

        function(err){

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                mensaje: "Producto actualizado"
            });
        }
    );
});

// =========================
// REGISTRO USUARIO
// =========================

app.post("/registro", (req, res) => {

    const {
        nombre,
        ocupacion,
        email,
        password
    } = req.body;

    // VALIDAR CAMPOS

    if(
        !nombre ||
        !ocupacion ||
        !email ||
        !password
    ){
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    // INSERTAR USUARIO

    db.run(
        `
        INSERT INTO usuarios
        (nombre, ocupacion, email, password)

        VALUES (?, ?, ?, ?)
        `,
        [
            nombre,
            ocupacion,
            email,
            password
        ],

        function(err){

            if(err){

                if(err.message.includes("UNIQUE")){

                    return res.status(400).json({
                        mensaje: "El correo ya existe"
                    });
                }

                return res.status(500).json(err);
            }

            res.json({
                mensaje: "Usuario registrado correctamente",
                id: this.lastID
            });
        }
    );
});

// =========================
// LOGIN
// =========================

app.post("/login", (req, res) => {

    const {
        email,
        password
    } = req.body;

    if(!email || !password){

        return res.status(400).json({
            mensaje: "Completa todos los campos"
        });
    }

    db.get(
        `
        SELECT * FROM usuarios

        WHERE email = ?
        AND password = ?
        `,
        [email, password],

        (err, usuario) => {

            if(err){
                return res.status(500).json(err);
            }

            // SI NO EXISTE

            if(!usuario){

                return res.status(401).json({
                    mensaje: "Correo o contraseña incorrectos"
                });
            }

            // LOGIN EXITOSO

            res.json({
                mensaje: "Login exitoso",

                usuario: {
                    id: usuario.id,
                    nombre: usuario.nombre,
                    ocupacion: usuario.ocupacion,
                    email: usuario.email
                }
            });
        }
    );
});

// =========================
// PUERTO
// =========================

app.listen(3000, () => {

    console.log("Servidor activo en puerto 3000");
});