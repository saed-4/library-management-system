
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { calculateFine } from './fine-calculator.js';
import { BorrowStatus } from '../generated/prisma/enums.js';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: true,
        book: true,
      },
      orderBy: {
        requestDate: 'desc',
      },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    const dueDate = dto.dueDate
      ? new Date(dto.dueDate)
      : request.dueDate;

    if (dto.status === BorrowStatus.RETURNED && !dueDate) {
      throw new BadRequestException(
        'Set a due date before marking the book as returned',
      );
    }

    const returnDate =
      dto.status === BorrowStatus.RETURNED ? new Date() : undefined;

    const fineAmount =
      dto.status === BorrowStatus.RETURNED
        ? calculateFine(dueDate!, returnDate!)
        : request.fineAmount;

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        ...(dto.dueDate && { dueDate }),
        ...(returnDate && { returnDate }),
        fineAmount,
      },
    });
  }
}
