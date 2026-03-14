import fs from 'fs/promises';

export default class ProductManager {
    constructor(path) { this.path = path; }

    async getProducts() {
        try {
            const data = await fs.readFile(this.path, 'utf-8');
            return JSON.parse(data);
        } catch (error) { return []; }
    }

    async addProduct(obj) {
        const products = await this.getProducts();
        const id = products.length === 0 ? 1 : products[products.length - 1].id + 1;
        const newProduct = { id, status: true, thumbnails: [], ...obj };
        products.push(newProduct);
        await fs.writeFile(this.path, JSON.stringify(products, null, '\t'));
        return newProduct;
    }

    async getProductById(id) {
        const products = await this.getProducts();
        return products.find(p => p.id === parseInt(id));
    }

    async deleteProduct(id) {
        const products = await this.getProducts();
        const filtered = products.filter(p => p.id !== parseInt(id));
        if (products.length === filtered.length) return false;
        await fs.writeFile(this.path, JSON.stringify(filtered, null, '\t'));
        return true;
    }
}