import { Injectable } from '@nestjs/common';

@Injectable()
export class ArticleService {

    // constructor (private readonly articleRepository: ArticleRepository) {}

  async createArticle() {
    return {
      title: 'Test Article',
      content: 'This is a test article.',
    };
  }
}
