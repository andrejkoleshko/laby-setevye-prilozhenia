import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { MoviesService } from './movies.service';
import { RpcException } from '@nestjs/microservices';

@Controller()
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @MessagePattern('get_movie')
  getMovie(@Payload() id: number) {
    const movie = this.moviesService.getMovie(id);
    if (!movie) {
      throw new RpcException({ statusCode: 404, message: 'Movie not found' });
    }
    return movie;
  }

  @MessagePattern('create_movie')
  createMovie(@Payload() data: { title: string; genre: string; year: number; rating: number }) {
    return this.moviesService.createMovie(data);
  }

  @MessagePattern('list_movies')
  listMovies() {
    return this.moviesService.listMovies();
  }
}
