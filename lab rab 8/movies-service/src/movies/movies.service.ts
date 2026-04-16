import { Injectable, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { RpcException } from '@nestjs/microservices';


export interface Movie {
  id: number;
  title: string;
  genre: string;
  year: number;
  rating: number;
}

@Injectable()
export class MoviesService {
  private movies: Movie[] = [];
  private nextId = 1;

  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}

  async getMovie(id: number): Promise<Movie> {
  const key = `movie:${id}`;

  // Проверяем кэш
  const cached = await this.cacheManager.get<Movie>(key);
  if (cached) {
    console.log(`[Redis] HIT ${key}`);
    return cached;
  }

  console.log(`[Redis] MISS ${key}`);

  // Ищем фильм
  const movie = this.movies.find(m => m.id === id);

  if (!movie) {
    throw new RpcException({
      statusCode: 404,
      message: `Movie with id ${id} not found`,
    });
  }

  // Кэшируем найденный фильм
  await this.cacheManager.set(key, movie);

  return movie;
}


  createMovie(data: { title: string; genre: string; year: number; rating: number }): Movie {
    const movie: Movie = { id: this.nextId++, ...data };
    this.movies.push(movie);

    // Инвалидируем список фильмов
    this.cacheManager.del('movies:list');

    return movie;
  }

  async listMovies(): Promise<Movie[]> {
    const key = 'movies:list';

    const cached = await this.cacheManager.get<Movie[]>(key);
    if (cached) {
      console.log(`[Redis] HIT ${key}`);
      return cached;
    }

    console.log(`[Redis] MISS ${key}`);
    await this.cacheManager.set(key, this.movies);

    return this.movies;
  }
}
