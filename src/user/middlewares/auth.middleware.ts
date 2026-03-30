import { AuthRequest } from '@/types/expressRequest.interface';
import { UserEntity } from '@/user/user.entity';
import { UserService } from '@/user/user.service';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { verify } from 'jsonwebtoken';

@Injectable()
export class AuthMiddleware {
  constructor(private readonly userService: UserService) {}
  async use(req: AuthRequest, res: Response, next: NextFunction) {
    if (!req.headers.authorization) {
      req.user = new UserEntity();
      return next();
    }

    const token = req.headers.authorization.split(' ')[1];
    try {
      if (!process.env.JWT_SECRET) {
        throw new HttpException(
          'JWT_SECRET is not defined',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      const decoded = verify(token, process.env.JWT_SECRET || 'secret');
      const user = await this.userService.findById(decoded.id);

      req.user = user;
      next();
    } catch (err) {
      req.user = new UserEntity();
      next();
    }
  }
}
