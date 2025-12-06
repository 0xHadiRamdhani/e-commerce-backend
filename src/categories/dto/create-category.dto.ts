import { IsString, IsNotEmpty, IsOptional, IsNumber, Min, IsBoolean, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCategoryDto {
    @ApiProperty({ description: 'Category name', example: 'Pakaian Pria' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    name: string;

    @ApiProperty({ description: 'Category slug for SEO-friendly URLs', example: 'pakaian-pria' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    slug: string;

    @ApiPropertyOptional({ description: 'Category description', example: 'Koleksi pakaian pria terlengkap dan terbaru' })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiPropertyOptional({ description: 'Parent category ID for sub-categories', example: 1 })
    @IsNumber()
    @IsOptional()
    parentId?: number;

    @ApiPropertyOptional({ description: 'Category image URL', example: 'https://cdn.example.com/images/categories/pakaian-pria.jpg' })
    @IsString()
    @IsOptional()
    @MaxLength(500)
    imageUrl?: string;

    @ApiPropertyOptional({ description: 'Sort order for category display', example: 1, default: 0 })
    @IsNumber()
    @IsOptional()
    @Min(0)
    sortOrder?: number = 0;

    @ApiPropertyOptional({ description: 'Category active status', example: true, default: true })
    @IsBoolean()
    @IsOptional()
    isActive?: boolean = true;

    @ApiPropertyOptional({ description: 'SEO meta title', example: 'Pakaian Pria - Fashion Modern & Stylish' })
    @IsString()
    @IsOptional()
    @MaxLength(255)
    metaTitle?: string;

    @ApiPropertyOptional({ description: 'SEO meta description', example: 'Temukan koleksi pakaian pria terlengkap di toko online kami' })
    @IsString()
    @IsOptional()
    metaDescription?: string;

    @ApiPropertyOptional({ description: 'SEO meta keywords', example: 'pakaian pria, fashion pria, baju pria' })
    @IsString()
    @IsOptional()
    metaKeywords?: string;
}