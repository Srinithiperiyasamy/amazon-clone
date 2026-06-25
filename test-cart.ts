import { db } from './lib/db';

async function main() {
  try {
    const [userRows] = await db.execute('SELECT * FROM user LIMIT 1');
    const [productRows] = await db.execute('SELECT * FROM product LIMIT 1');
    const user = (userRows as Array<{ id: string }>)[0];
    const product = (productRows as Array<{ id: string }>)[0];
    
    if (!user || !product) {
      console.log('No user or product found');
      return;
    }
    
    const [existingRows] = await db.execute(
      'SELECT * FROM cartItem WHERE userId = ? AND productId = ? LIMIT 1',
      [user.id, product.id],
    );
    const existing = (existingRows as unknown[])[0];
    console.log('Existing:', existing);

    if (!existing) {
      const id = crypto.randomUUID();
      await db.execute(
        'INSERT INTO cartItem (id, userId, productId, quantity) VALUES (?, ?, ?, ?)',
        [id, user.id, product.id, 1],
      );
      console.log('Created:', { id, userId: user.id, productId: product.id, quantity: 1 });
    }
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await db.end();
  }
}

main();
