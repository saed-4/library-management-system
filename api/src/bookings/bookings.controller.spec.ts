
import { describe, it, expect } from 'vitest';
import { Test } from '@nestjs/testing';
import { BookingsController } from './bookings.controller.js';
import { BookingsService } from './bookings.service.js';

describe('BookingsController', () => {
  it('should be defined', async () => {
    const module = await Test.createTestingModule({
      controllers: [BookingsController],
      providers: [
        {
          provide: BookingsService,
          useValue: {
            create: async () => ({}),
            findAll: async () => [],
          },
        },
      ],
    }).compile();

    expect(module.get(BookingsController)).toBeDefined();
  });
});
