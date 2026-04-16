import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

export interface Book {
  id: number;
  title: string;
  author: string;
  genre?: string;
  pages?: number;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class BooksService {
  private books = new Map<number, Book>();
  private idCounter = 1;
  private readonly logger = new Logger(BooksService.name);

  create(createBookDto: CreateBookDto): Book {
    const id = this.idCounter++;
    const book: Book = {
      id,
      ...createBookDto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.books.set(id, book);
    this.logger.log(`Создана книга ID=${id}`);
    return book;
  }

  findAll(
    search?: string,
    genre?: string,
    sortBy: keyof Book = 'createdAt',
    order: 'asc' | 'desc' = 'asc',
    minPages?: number,
    maxPages?: number,
    page = 1,
    limit = 10,
  ): Book[] {
    let results = Array.from(this.books.values());

    if (search) {
      const s = search.toLowerCase();
      results = results.filter(
        (b) =>
          b.title.toLowerCase().includes(s) ||
          b.author.toLowerCase().includes(s),
      );
    }

    if (genre) {
      results = results.filter((b) => b.genre === genre);
    }

    if (minPages !== undefined || maxPages !== undefined) {
      results = results.filter((b) => {
        if (minPages && b.pages && b.pages < minPages) return false;
        if (maxPages && b.pages && b.pages > maxPages) return false;
        return true;
      });
    }

    results = results.sort((a, b) => {
    const A = a[sortBy];
    const B = b[sortBy];

    // Если оба undefined — считаем равными
    if (A === undefined && B === undefined) return 0;

    // undefined всегда в конце
    if (A === undefined) return 1;
    if (B === undefined) return -1;

    if (A < B) return order === 'asc' ? -1 : 1;
    if (A > B) return order === 'asc' ? 1 : -1;
    return 0;
    });


    const start = (page - 1) * limit;
    return results.slice(start, start + limit);
  }

  findOne(id: number): Book {
    const book = this.books.get(id);
    if (!book) {
      throw new NotFoundException(`Книга с ID ${id} не найдена`);
    }
    return book;
  }

  update(id: number, updateBookDto: UpdateBookDto): Book {
    const book = this.findOne(id);
    const updated: Book = {
      ...book,
      ...updateBookDto,
      updatedAt: new Date(),
    };
    this.books.set(id, updated);
    this.logger.log(`Обновлена книга ID=${id}`);
    return updated;
  }

  remove(id: number): void {
    this.findOne(id);
    this.books.delete(id);
    this.logger.warn(`Удалена книга ID=${id}`);
  }

  getGenres(): string[] {
    const genres = new Set(
      Array.from(this.books.values())
        .map((b) => b.genre)
        .filter((g) => g !== undefined) as string[],
    );
    return Array.from(genres);
  }
}
