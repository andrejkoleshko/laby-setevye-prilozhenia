import { Test, TestingModule } from '@nestjs/testing';
import { BooksService } from './books.service';

describe('BooksService', () => {
  let service: BooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BooksService],
    }).compile();

    service = module.get<BooksService>(BooksService);
  });

  it('создаёт книгу', () => {
    const book = service.create({ title: 'Тест', author: 'Автор' });
    expect(book.id).toBeDefined();
    expect(book.title).toBe('Тест');
  });

  it('возвращает список книг', () => {
    service.create({ title: 'Книга', author: 'Автор' });
    const books = service.findAll();
    expect(books.length).toBeGreaterThan(0);
  });

  it('возвращает книгу по ID', () => {
    const created = service.create({ title: 'Книга', author: 'Автор' });
    const found = service.findOne(created.id);
    expect(found.title).toBe('Книга');
  });

  it('обновляет книгу', () => {
    const created = service.create({ title: 'Книга', author: 'Автор' });
    const updated = service.update(created.id, { title: 'Новое название' });
    expect(updated.title).toBe('Новое название');
  });

  it('удаляет книгу', () => {
    const created = service.create({ title: 'Книга', author: 'Автор' });
    service.remove(created.id);
    expect(() => service.findOne(created.id)).toThrow();
  });
});
