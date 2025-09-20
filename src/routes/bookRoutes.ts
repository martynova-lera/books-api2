import { Elysia, t } from 'elysia';
import { bookController } from '../controllers/bookController';

export const bookRoutes = new Elysia({ prefix: '/api' })
  .get('/books', async () => {
    return await bookController.getAllBooks();
  })
  .get('/books/:id', async ({ params }) => {
    return await bookController.getBookById(Number(params.id));
  })
  .post('/books', async ({ body }) => {
    return await bookController.createBook(body);
  }, {
    body: t.Object({
      title: t.String(),
      author: t.String()
    })
  })
  .delete('/books/:id', async ({ params }) => {
    return await bookController.deleteBook(Number(params.id));
  });