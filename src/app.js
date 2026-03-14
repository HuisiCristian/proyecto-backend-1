import express from 'express';
import { engine } from 'express-handlebars';
import { Server } from 'socket.io';
import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import ProductManager from './managers/ProductManager.js';
import __dirname from './utils.js';

const app = express();
const PORT = 8080;
const manager = new ProductManager('./src/data/products.json');

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(`${__dirname}/public`));

// Inyectar Socket.io en las peticiones
app.use((req, res, next) => {
    req.io = io;
    next();
});

// Configuración de Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', `${__dirname}/views`);

// Rutas de la API
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// Rutas de las Vistas
app.get('/', async (req, res) => {
    const products = await manager.getProducts();
    res.render('home', { products });
});

app.get('/realtimeproducts', (req, res) => {
    res.render('realTimeProducts');
});

const httpServer = app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));

// Configuración de WebSockets
const io = new Server(httpServer);

io.on('connection', async (socket) => {
    console.log('Nuevo cliente conectado');
    const products = await manager.getProducts();
    socket.emit('updateProducts', products);
});