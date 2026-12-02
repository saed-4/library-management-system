
import { describe, it, expect, vi } from 'vitest';
import { Test } from '@nestjs/testing';
import { BorrowRequestsService } from './borrow-requests.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('BorrowRequestsService', () => {
  it('should be defined', async () => {
    const module = await Test.createTestingModule({
      providers: [
        BorrowRequestsService,
        {
          provide: PrismaService,
          useValue: {
            book: { findUnique: vi.fn() },
            borrowRequest: {
              create: vi.fn(),
              findMany: vi.fn(),
              findUnique: vi.fn(),
              update: vi.fn(),
            },
          },
        },
      ],
    }).compile();

    expect(module.get(BorrowRequestsService)).toBeDefined();
  });
});
