import { IsString, IsNotEmpty, IsNumber, IsOptional, IsBoolean, IsEnum, Min, MaxLength, IsDecimal, IsUrl } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
    @ApiProperty({ description: 'Product slug for SEO-friendly URLs', example: 'kaos-polos-hitam' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    slug: string;

    @ApiProperty({ description: 'Product name', example: 'Kaos Polos Hitam Premium' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    name: string;

    @ApiPropertyOptional({ description: 'Product description', example: 'Kaos polos berkualitas premium dengan bahan 100% katun' })
    @IsString()
    @IsOptional()
    @MaxLength(2000)
    description?: string;

    @ApiProperty({ description: 'Product price in IDR', example: 85000 })
    @IsNumber()
    @Min(0)
    price: number;

    @ApiPropertyOptional({ description: 'Stock quantity', example: 150, default: 0 })
    @IsNumber()
    @Min(0)
    @IsOptional()
    stockQuantity?: number = 0;

    @ApiPropertyOptional({ description: 'Main product image URL', example: 'https://cdn.example.com/images/kaos-polos-hitam.jpg' })
    @IsUrl()
    @IsOptional()
    @MaxLength(500)
    mainImageUrl?: string;

    @ApiPropertyOptional({ description: 'Category ID', example: 1 })
    @IsNumber()
    @IsOptional()
    categoryId?: number;

    @ApiPropertyOptional({ description: 'Product SKU', example: 'KPH-001' })
    @IsString()
    @IsOptional()
    @MaxLength(100)
    sku?: string;

    @ApiPropertyOptional({ description: 'Product status', example: 'active', default: 'active' })
    @IsString()
    @IsOptional()
    status?: string = 'active';

    @ApiPropertyOptional({ description: 'Featured product flag', example: false, default: false })
    @IsBoolean()
    @IsOptional()
    featured?: boolean = false;

    @ApiPropertyOptional({ description: 'Product weight in kg', example: 0.25 })
    @IsNumber()
    @IsOptional()
    @Min(0)
    weight?: number;

    @ApiPropertyOptional({ description: 'Product dimensions', example: { length: 70, width: 50, height: 2 } })
    @IsOptional()
    dimensions?: {
        length: number;
        width: number;
        height: number;
    };

    @ApiPropertyOptional({ description: 'SEO meta title', example: 'Kaos Polos Hitam Premium - Toko Online' })
    @IsString()
    @IsOptional()
    @MaxLength(255)
    metaTitle?: string;

    @ApiPropertyOptional({ description: 'SEO meta description', example: 'Beli kaos polos hitam berkualitas premium di toko online kami' })
    @IsString()
    @IsOptional()
    metaDescription?: string;

    @ApiPropertyOptional({ description: 'SEO meta keywords', example: 'kaos polos, kaos hitam, pakaian pria' })
    @IsString()
    @IsOptional()
    metaKeywords?: string;
}