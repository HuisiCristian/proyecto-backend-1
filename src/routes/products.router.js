import { Router } from 'express';
import ProductManager from '../managers/ProductManager.js';

const router = Router();
const manager = new ProductManager('./src/data/products.json');

router.get('/', async (req, res) => {
    const products = await manager.getProducts();
    res.json({ status: "success", payload: products });
});

router.get('/:pid', async (req, res) => {
    const product = await manager.getProductById(req.params.pid);
    if (!product) return res.status(404).json({ error: "No encontrado" });
    res.json({ status: "success", payload: product });
});

router.post('/', async (req, res) => {
    const newProd = await manager.addProduct(req.body);
    // Para Entrega 2: Avisar al socket si existe
    if (req.io) {
        const updatedList = await manager.getProducts();
        req.io.emit('updateProducts', updatedList);
    }
    res.status(201).json({ status: "success", payload: newProd });
});

router.put('/:pid', async (req, res) => {
    const updated = await manager.updateProduct(req.params.pid, req.body);
    res.json({ status: "success", payload: updated });
});

router.delete('/:pid', async (req, res) => {
    await manager.deleteProduct(req.params.pid);
    if (req.io) {
        const updatedList = await manager.getProducts();
        req.io.emit('updateProducts', updatedList);
    }
    res.json({ status: "success", message: "Eliminado" });
});

export default router;