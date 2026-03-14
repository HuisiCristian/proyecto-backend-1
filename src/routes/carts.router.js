import { Router } from 'express';
import CartManager from '../managers/CartManager.js';

const router = Router();
const manager = new CartManager('./src/data/carts.json');

router.post('/', async (req, res) => {
    const cart = await manager.createCart();
    res.status(201).json({ status: "success", payload: cart });
});

router.get('/:cid', async (req, res) => {
    const cart = await manager.getCartById(req.params.cid);
    if (!cart) return res.status(404).json({ error: "No encontrado" });
    res.json({ status: "success", payload: cart.products });
});

router.post('/:cid/product/:pid', async (req, res) => {
    const updated = await manager.addProductToCart(req.params.cid, req.params.pid);
    res.json({ status: "success", payload: updated });
});

export default router;