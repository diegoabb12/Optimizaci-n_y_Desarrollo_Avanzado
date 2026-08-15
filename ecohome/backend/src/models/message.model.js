const pool =
require('../config/database');

const MessageModel = {

    async create(
        userId,
        text
    ) {

        const query = `
            INSERT INTO messages
                (
                    user_id,
                    text
                )
            VALUES
                ($1, $2)
            RETURNING
                id,
                user_id,
                text,
                created_at
        `;

        const values = [
            userId,
            text
        ];

        const result =
            await pool.query(
                query,
                values
            );

        return result.rows[0];
    },


    async getLastTen() {

        const query = `
            SELECT
                m.id,
                m.user_id,
                u.username,
                m.text,
                m.created_at
            FROM messages m
            INNER JOIN users u
                ON u.id = m.user_id
            ORDER BY m.created_at DESC
            LIMIT 10
        `;

        const result =
            await pool.query(query);

        return result.rows.reverse();
    }

};

module.exports = MessageModel;
