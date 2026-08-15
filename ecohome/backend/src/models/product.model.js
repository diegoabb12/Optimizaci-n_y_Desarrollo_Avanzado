const pool = require('../config/database');

class ProductModel {

    static async getAll() {

        const result = await pool.query(
            'SELECT * FROM products ORDER BY id'
        );

        return result.rows;
    }

    static async getById(id) {

        const result = await pool.query(
            'SELECT * FROM products WHERE id = $1',
            [id]
        );

        return result.rows[0];
    }

    static async create(name, price) {

        const result = await pool.query(
            `INSERT INTO products (name, price)
             VALUES ($1, $2)
             RETURNING *`,
            [name, price]
        );

        return result.rows[0];
    }

    static async update(id, name, price) {

        const result = await pool.query(
            `UPDATE products
             SET name = COALESCE($1, name),
                 price = COALESCE($2, price),
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $3
             RETURNING *`,
            [name, price, id]
        );

        return result.rows[0];
    }

    static async delete(id) {

        const result = await pool.query(
            'DELETE FROM products WHERE id = $1 RETURNING *',
            [id]
        );

        return result.rows[0];
    }
}

module.exports = ProductModel;
