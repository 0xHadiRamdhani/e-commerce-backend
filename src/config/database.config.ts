import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Product, Category, User, Order, OrderItem } from '../entities';

export const databaseConfig: TypeOrmModuleOptions = {
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'ecommerce_db',
    entities: [Product, Category, User, Order, OrderItem],
    synchronize: process.env.NODE_ENV !== 'production',
    logging: process.env.NODE_ENV === 'development',
    migrations: ['dist/migrations/*.js'],
    migrationsRun: false,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
};

// Alternative MySQL configuration
export const mysqlConfig: TypeOrmModuleOptions = {
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306'),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'ecommerce_db',
    entities: [Product, Category, User, Order, OrderItem],
    synchronize: process.env.NODE_ENV !== 'production',
    logging: process.env.NODE_ENV === 'development',
    migrations: ['dist/migrations/*.js'],
    migrationsRun: false,
};

// MongoDB configuration (alternative)
export const mongodbConfig = {
    type: 'mongodb',
    url: process.env.MONGODB_URL || 'mongodb://localhost:27017/ecommerce',
    entities: [Product, Category, User, Order, OrderItem],
    synchronize: true,
    useNewUrlParser: true,
    useUnifiedTopology: true,
};