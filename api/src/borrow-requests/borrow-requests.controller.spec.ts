
import { describe, it, expect } from 'vitest';
import { Test } from '@nestjs/testing';
import { BorrowRequestsController } from './borrow-requests.controller.js';
import { BorrowRequestsService } from './borrow-requests.service.js';

describe('BorrowRequestsController', () => {
  it('should be defined', async () => {
    const module = await Test.createTestingModule({
      controllers: [BorrowRequestsController],
      providers: [
        {
          provide: BorrowRequestsService,
          useValue: {
            create: async () => ({}),
            findAll: async () => [],
            updateStatus: async () => ({}),
          },
        },
      ],
    }).compile();

    expect(module.get(BorrowRequestsController)).toBeDefined();
  });
});
