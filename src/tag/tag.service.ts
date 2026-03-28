import { Injectable } from '@nestjs/common';

@Injectable()
export class TagService {
  getAll() {
    return ['ai', 'typscript', 'javascript', 'movie','news'];
  }
}
