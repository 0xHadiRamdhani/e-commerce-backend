import { IsNumber, IsString, IsNotEmpty, IsOptional, Min, IsObject, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrderItemDto {
    @ApiProperty({ description: 'Product ID', example: 1 })
    @IsNumber()
    @IsNotEmpty()
    productId: number;

    @ApiProperty({ description: 'Product name at time of order', example: 'Kaos Polos Hitam' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    productName: string;

    @ApiProperty({ description: 'Product slug at time of order', example: 'kaos-polos-hitam' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    productSlug: string;

    @ApiPropertyOptional({ description: 'Product image URL at time of order', example: 'https://cdn.example.com/images/kaos-polos-hitam.jpg' })
    @IsString()
    @IsOptional()
    @MaxLength(500)
    productImageUrl?: string;

    @ApiProperty({ description: 'Quantity ordered', example: 2 })
    @IsNumber()
    @Min(1)
    quantity: number;

    @ApiProperty({ description: 'Unit price at time of order', example: 85000 })
    @IsNumber()
    @Min(0)
    unitPrice: number;

    @ApiPropertyOptional({ description: 'Product variant information', example: { size: 'M', color: 'Hitam' } })
    @IsObject()
    @IsOptional()
    variantInfo?: {
        size?: string;
        color?: string;
        material?: string;
        [key: string]: any;
    };
}