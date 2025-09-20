import prisma from '../database/client';
import { CreateBookDto } from '../types/book';

export class BookController {
  async getAllBooks() {
    return await prisma.book.findMany();
  }

  async getBookById(id: number) {
    const book = await prisma.book.findUnique({ where: { id } });
    if (!book) throw new Error('Book not found');
    return book;
  }

  async createBook(data: CreateBookDto) {
    return await prisma.book.create({ data });
  }

  async deleteBook(id: number) {
    return await prisma.book.delete({ where: { id } });
  }
}

export const bookController = new BookController();