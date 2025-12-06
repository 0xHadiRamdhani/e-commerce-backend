import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, Index } from 'typeorm';
import { Order } from './order.entity';
import { Product } from './product.entity';

@Entity('order_items')
@Index(['order'])
@Index(['product'])
export class OrderItem {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Order, order => order.items, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'order_id' })
    order: Order;

    @Column({ name: 'order_id' })
    orderId: number;

    @ManyToOne(() => Product, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'product_id' })
    product: Product;

    @Column({ name: 'product_id' })
    productId: number;

    @Column({ name: 'product_name', length: 255 })
    productName: string;

    @Column({ name: 'product_slug', length: 255 })
    productSlug: string;

    @Column({ name: 'product_image_url', length: 500, nullable: true })
    productImageUrl: string;

    @Column()
    quantity: number;

    @Column({ name: 'unit_price', type: 'decimal', precision: 12, scale: 2 })
    unitPrice: number;

    @Column({ name: 'total_price', type: 'decimal', precision: 12, scale: 2 })
    totalPrice: number;

    @Column({ name: 'variant_info', type: 'json', nullable: true })
    variantInfo: {
        size?: string;
        color?: string;
        material?: string;
        [key: string]: any;
    };

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    // Virtual properties
    get productSubtotal(): number {
        return this.unitPrice * this.quantity;
    }

    // Method untuk kalkulasi total price
    calculateTotalPrice(): void {
        this.totalPrice = this.unitPrice * this.quantity;
    }

    // Method untuk update quantity
    updateQuantity(newQuantity: number): void {
        this.quantity = newQuantity;
        this.calculateTotalPrice();
    }
}