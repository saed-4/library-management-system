
import { Module } from '@nestjs/common';
import { BorrowRequestsController } from './borrow-requests.controller.js';
import { BorrowRequestsService } from './borrow-requests.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  controllers: [BorrowRequestsController],
  providers: [BorrowRequestsService, PrismaService],
})
export class BorrowRequestsModule {}
