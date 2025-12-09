import express from 'express';
import filmRoutes from './routes/film.routes';
import path from 'path';

const app = express();

// Middleware para entender los datos JSON que enviamos
app.use(express.json());

// Configurar la carpeta pública (donde está el index.html)
app.use(express.static(path.join(__dirname, '../public')));

// Configurar las rutas de la API
app.use('/films', filmRoutes);

// Arrancar el servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
