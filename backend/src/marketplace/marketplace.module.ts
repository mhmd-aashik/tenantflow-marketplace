import { Module } from '@nestjs/common';
import { MarketplaceService } from './marketplace.service.js';
import { MarketplaceController } from './marketplace.controller.js';

@Module({
  providers: [MarketplaceService],
  controllers: [MarketplaceController]
})
export class MarketplaceModule {}
