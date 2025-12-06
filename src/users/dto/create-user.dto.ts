import { IsString, IsNotEmpty, IsOptional, IsEmail, MinLength, MaxLength, IsEnum, IsBoolean, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserRole, UserStatus } from '../../entities/user.entity';

export class CreateUserDto {
    @ApiProperty({ description: 'User email address', example: 'john.doe@example.com' })
    @IsEmail()
    @IsNotEmpty()
    @MaxLength(255)
    email: string;

    @ApiProperty({ description: 'User password (min 8 characters)', example: 'Password123!' })
    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(255)
    @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
        message: 'Password must contain uppercase, lowercase, number/special character'
    })
    password: string;

    @ApiPropertyOptional({ description: 'User role', example: 'customer', default: 'customer' })
    @IsEnum(UserRole)
    @IsOptional()
    role?: UserRole = UserRole.CUSTOMER;

    @ApiPropertyOptional({ description: 'First name', example: 'John' })
    @IsString()
    @IsOptional()
    @MaxLength(100)
    firstName?: string;

    @ApiPropertyOptional({ description: 'Last name', example: 'Doe' })
    @IsString()
    @IsOptional()
    @MaxLength(100)
    lastName?: string;

    @ApiPropertyOptional({ description: 'Phone number', example: '+6281234567890' })
    @IsString()
    @IsOptional()
    @MaxLength(20)
    phone?: string;

    @ApiPropertyOptional({ description: 'Avatar image URL', example: 'https://cdn.example.com/avatars/john-doe.jpg' })
    @IsString()
    @IsOptional()
    @MaxLength(500)
    avatarUrl?: string;

    @ApiPropertyOptional({ description: 'Email verification status', example: false, default: false })
    @IsBoolean()
    @IsOptional()
    emailVerified?: boolean = false;

    @ApiPropertyOptional({ description: 'Phone verification status', example: false, default: false })
    @IsBoolean()
    @IsOptional()
    phoneVerified?: boolean = false;

    @ApiPropertyOptional({ description: 'User status', example: 'active', default: 'active' })
    @IsEnum(UserStatus)
    @IsOptional()
    status?: UserStatus = UserStatus.ACTIVE;
}