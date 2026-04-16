import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Inject,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { LoggingInterceptor } from '../interceptors/logging.interceptor';
import { CircuitBreakerInterceptor } from '../common/circuit-breaker.interceptor';
import { from } from 'rxjs';

@Controller('movies')
@UseGuards(JwtAuthGuard)
@UseInterceptors(LoggingInterceptor, CircuitBreakerInterceptor)
export class MoviesController {
  constructor(
    @Inject('MOVIES_SERVICE') private moviesClient: ClientProxy,
    @Inject('RABBITMQ_SERVICE') private rabbitClient: ClientProxy,
  ) {}

  @Get(':id')
  getMovie(@Param('id') id: string) {
    return from(
      this.moviesClient.send('get_movie', parseInt(id))
    );
  }

  @Get()
  listMovies() {
    return from(
      this.moviesClient.send('list_movies', {})
    );
  }

  @Post()
  async createMovie(
    @Body() data: { title: string; genre: string; year: number; rating: number }
  ) {
    const movie = await this.moviesClient.send('create_movie', data).toPromise();

    this.rabbitClient.emit('movie_created', movie);
    console.log('[RabbitMQ] Event movie_created sent:', movie);

    return movie;
  }
}
