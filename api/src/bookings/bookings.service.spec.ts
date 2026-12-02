
import { describe, it, expect, vi } from 'vitest';
import { Test } from '@nestjs/testing';
import { BookingsService } from './bookings.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('BookingsService', () => {
  it('should be defined', async () => {
    const module = await Test.createTestingModule({
      providers: [
        BookingsService,
        {
          provide: PrismaService,
          useValue: {
            space: { findUnique: vi.fn() },
            booking: {
              findFirst: vi.fn(),
              create: vi.fn(),
              findMany: vi.fn(),
            },
          },
        },
      ],
    }).compile();

    expect(module.get(BookingsService)).toBeDefined();
  });
});
