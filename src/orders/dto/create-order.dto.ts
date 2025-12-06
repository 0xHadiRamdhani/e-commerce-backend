import { IsString, IsNotEmpty, IsOptional, IsNumber, Min, IsEnum, IsArray, ValidateNested, IsObject } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { OrderStatus, PaymentStatus, PaymentMethod } from '../../entities/order.entity';
import { CreateOrderItemDto } from './create-order-item.dto';

export class CreateOrderDto {
    @ApiProperty({ description: 'User ID who placed the order', example: 1 })
    @IsNumber()
    @IsNotEmpty()
    userId: number;

    @ApiPropertyOptional({ description: 'Order status', example: 'pending', default: 'pending' })
    @IsEnum(OrderStatus)
    @IsOptional()
    status?: OrderStatus = OrderStatus.PENDING;

    @ApiPropertyOptional({ description: 'Payment status', example: 'pending', default: 'pending' })
    @IsEnum(PaymentStatus)
    @IsOptional()
    paymentStatus?: PaymentStatus = PaymentStatus.PENDING;

    @ApiPropertyOptional({ description: 'Payment method', example: 'bank_transfer' })
    @IsEnum(PaymentMethod)
    @IsOptional()
    paymentMethod?: PaymentMethod;

    @ApiPropertyOptional({ description: 'Subtotal amount', example: 250000 })
    @IsNumber()
    @IsOptional()
    @Min(0)
    subtotal?: number;

    @ApiPropertyOptional({ description: 'Tax amount', example: 25000, default: 0 })
    @IsNumber()
    @IsOptional()
    @Min(0)
    taxAmount?: number = 0;

    @ApiPropertyOptional({ description: 'Shipping cost', example: 15000, default: 0 })
    @IsNumber()
    @IsOptional()
    @Min(0)
    shippingCost?: number = 0;

    @ApiPropertyOptional({ description: 'Total amount', example: 290000 })
    @IsNumber()
    @IsOptional()
    @Min(0)
    totalAmount?: number;

    @ApiPropertyOptional({ description: 'Currency code', example: 'IDR', default: 'IDR' })
    @IsString()
    @IsOptional()
    currency?: string = 'IDR';

    @ApiPropertyOptional({ description: 'Shipping address information' })
    @IsObject()
    @IsOptional()
    shippingAddress?: {
        recipient_name: string;
        phone: string;
        address_line1: string;
        address_line2?: string;
        city: string;
        province: string;
        postal_code: string;
        country: string;
    };

    @ApiPropertyOptional({ description: 'Billing address information' })
    @IsObject()
    @IsOptional()
    billingAddress?: {
        recipient_name: string;
        phone: string;
        address_line1: string;
        address_line2?: string;
        city: string;
        province: string;
        postal_code: string;
        country: string;
    };

    @ApiPropertyOptional({ description: 'Order notes', example: 'Mohon kirim di hari kerja' })
    @IsString()
    @IsOptional()
    notes?: string;

    @ApiProperty({ description: 'Order items', type: [CreateOrderItemDto] })
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateOrderItemDto)
    items: CreateOrderItemDto[];
}