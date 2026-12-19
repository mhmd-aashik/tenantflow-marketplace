import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsString,
  IsInt,
  IsBoolean,
  IsOptional,
  Length,
  MaxLength,
  Min,
  Max,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'MacBook Pro' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @Length(2, 200)
  name!: string;

  @ApiPropertyOptional({ example: '16-inch laptop' })
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string;

  @ApiProperty({ example: 799900 })
  @IsInt()
  @Min(0)
  @Max(2147483647)
  priceMinor!: number;

  @ApiProperty({ example: 10 })
  @IsInt()
  @Min(0)
  @Max(2147483647)
  stock!: number;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}
