import express from 'express';
import path from 'path';

// Importamos las rutas
import filmRoutes from './routes/film.routes';
import userRoutes from './routes/user.routes'; // Si esto sale en rojo, es que te falta crear el archivo user.routes.ts

const app = express();

// Middleware para entender JSON (necesario para enviar datos en el Login)
app.use(express.json());

// Servir la carpeta pública (donde está tu index.html y estilos)
// La carpeta 'public' debe estar en la raíz del proyecto, fuera de 'src'
app.use(express.static(path.join(__dirname, '../public')));

// Configuración de Rutas
app.use('/films', filmRoutes);
app.use('/users', userRoutes); // Esta es la ruta que usará el Login

// Arrancar el servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
