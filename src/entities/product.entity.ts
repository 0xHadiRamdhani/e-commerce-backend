import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Index } from 'typeorm';

@Entity('products')
@Index(['slug'], { unique: true })
@Index(['category'])
@Index(['status'])
@Index(['featured'])
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 255, unique: true })
    slug: string;

    @Column({ length: 255 })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    price: number;

    @Column({ name: 'stock_quantity', default: 0 })
    stockQuantity: number;

    @Column({ name: 'main_image_url', length: 500, nullable: true })
    mainImageUrl: string;

    @ManyToOne(() => require('./category.entity').Category, (category: any) => category.products, { nullable: true, onDelete: 'SET NULL' })
    @JoinColumn({ name: 'category_id' })
    category: any;

    @Column({ name: 'category_id', nullable: true })
    categoryId: number;

    @Column({ length: 100, unique: true, nullable: true })
    sku: string;

    @Column({ default: 'active' })
    status: string;

    @Column({ default: false })
    featured: boolean;

    @Column({ type: 'decimal', precision: 8, scale: 2, nullable: true })
    weight: number;

    @Column({ type: 'json', nullable: true })
    dimensions: {
        length: number;
        width: number;
        height: number;
    };

    @Column({ name: 'meta_title', length: 255, nullable: true })
    metaTitle: string;

    @Column({ name: 'meta_description', type: 'text', nullable: true })
    metaDescription: string;

    @Column({ name: 'meta_keywords', type: 'text', nullable: true })
    metaKeywords: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @DeleteDateColumn({ name: 'deleted_at' })
    deletedAt: Date;

    // Additional virtual properties for JSON response
    get isInStock(): boolean {
        return this.stockQuantity > 0 && this.status === 'active';
    }

    get formattedPrice(): string {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR'
        }).format(this.price);
    }
}