export interface Book {
  id?: number;
  title: string;
  author: string;
}

export interface CreateBookDto {
  title: string;
  author: string;
}