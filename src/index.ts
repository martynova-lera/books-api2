import { Elysia } from 'elysia';
import { createServer } from 'http';
import { PrismaClient } from '@prisma/client';

const app = new Elysia();
const prisma = new PrismaClient();

app.get('/', () => 'Books API is working!')

app.get('/api/books', async () => {
  try {
    const books = await prisma.book.findMany();
    return books;
  } catch (error) {
    console.error(error);
    return { error: 'Database error' };
  }
})

app.get('/api/books/:id', async ({ params }: { params: { id: string } }) => {
  try {
    const book = await prisma.book.findUnique({
      where: { id: Number(params.id) }
    });
    return book || { error: 'Book not found' };
  } catch (error) {
    console.error(error);
    return { error: 'Database error' };
  }
})

app.post('/api/books', async () => {
  try {

    const newBook = await prisma.book.create({
      data: {
        title: "Master and Margarita",
        author: "Mikhail Bulgakov"
      }
    });
    
    console.log('Book created:', newBook);
    return newBook;
    
  } catch (error: any) {
    console.error('Database error:', error);
    return { 
      error: 'Failed to create book', 
      details: error.message 
    };
  }
});

app.delete('/api/books/:id', async ({ params }: { params: { id: string } }) => {
  try {
    const deletedBook = await prisma.book.delete({
      where: { id: Number(params.id) }
    });
    return { 
      message: 'Book deleted successfully',
      book: deletedBook
    };
  } catch (error: any) {
    console.error('Delete error:', error);
    return { 
      error: 'Failed to delete book',
      details: error.message 
    };
  }
});

const server = createServer(async (req, res) => {
  try {
    const response = await app.handle(
      new Request(`http://${req.headers.host}${req.url}`, {
        method: req.method,
        headers: req.headers as any,
      })
    )
    
    res.statusCode = response.status;
    response.headers.forEach((value, key) => res.setHeader(key, value));
    res.end(await response.text());
  } catch (error) {
    res.statusCode = 500;
    res.end('Server Error');
  }
})


server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
})