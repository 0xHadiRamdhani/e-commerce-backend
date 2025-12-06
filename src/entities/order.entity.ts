import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, CreateDateColumn, UpdateDateColumn, Index, Relation } from 'typeorm';
import { User } from './user.entity';
import type { OrderItem } from './order-item.entity';

export enum OrderStatus {
    PENDING = 'pending',
    PROCESSING = 'processing',
    SHIPPED = 'shipped',
    DELIVERED = 'delivered',
    CANCELLED = 'cancelled',
    REFUNDED = 'refunded'
}

export enum PaymentStatus {
    PENDING = 'pending',
    PAID = 'paid',
    FAILED = 'failed',
    REFUNDED = 'refunded'
}

export enum PaymentMethod {
    BANK_TRANSFER = 'bank_transfer',
    CREDIT_CARD = 'credit_card',
    E_WALLET = 'e_wallet',
    COD = 'cod'
}

@Entity('orders')
@Index(['user'])
@Index(['status'])
@Index(['payment_status'])
@Index(['order_number'], { unique: true })
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'order_number', length: 50, unique: true })
    orderNumber: string;

    @ManyToOne(() => User, user => user.orders, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({ name: 'user_id' })
    userId: number;

    @Column({
        type: 'enum',
        enum: OrderStatus,
        default: OrderStatus.PENDING
    })
    status: OrderStatus;

    @Column({
        name: 'payment_status',
        type: 'enum',
        enum: PaymentStatus,
        default: PaymentStatus.PENDING
    })
    paymentStatus: PaymentStatus;

    @Column({
        name: 'payment_method',
        type: 'enum',
        enum: PaymentMethod,
        nullable: true
    })
    paymentMethod: PaymentMethod;

    @Column({ type: 'decimal', precision: 12, scale: 2 })
    subtotal: number;

    @Column({ name: 'tax_amount', type: 'decimal', precision: 12, scale: 2, default: 0 })
    taxAmount: number;

    @Column({ name: 'shipping_cost', type: 'decimal', precision: 12, scale: 2, default: 0 })
    shippingCost: number;

    @Column({ name: 'total_amount', type: 'decimal', precision: 12, scale: 2 })
    totalAmount: number;

    @Column({ default: 'IDR', length: 3 })
    currency: string;

    @Column({ name: 'shipping_address', type: 'json', nullable: true })
    shippingAddress: {
        recipient_name: string;
        phone: string;
        address_line1: string;
        address_line2?: string;
        city: string;
        province: string;
        postal_code: string;
        country: string;
    };

    @Column({ name: 'billing_address', type: 'json', nullable: true })
    billingAddress: {
        recipient_name: string;
        phone: string;
        address_line1: string;
        address_line2?: string;
        city: string;
        province: string;
        postal_code: string;
        country: string;
    };

    @Column({ type: 'text', nullable: true })
    notes: string;

    @Column({ name: 'tracking_number', length: 100, nullable: true })
    trackingNumber: string;

    @Column({ name: 'ordered_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    orderedAt: Date;

    @Column({ name: 'paid_at', type: 'timestamp', nullable: true })
    paidAt: Date;

    @Column({ name: 'shipped_at', type: 'timestamp', nullable: true })
    shippedAt: Date;

    @Column({ name: 'delivered_at', type: 'timestamp', nullable: true })
    deliveredAt: Date;

    @Column({ name: 'cancelled_at', type: 'timestamp', nullable: true })
    cancelledAt: Date;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @OneToMany('OrderItem', 'order', { cascade: ['insert', 'update'] })
    items: Relation<OrderItem>[];

    // Virtual properties
    get isPaid(): boolean {
        return this.paymentStatus === PaymentStatus.PAID;
    }

    get isCancelled(): boolean {
        return this.status === OrderStatus.CANCELLED;
    }

    get isDelivered(): boolean {
        return this.status === OrderStatus.DELIVERED;
    }

    get totalItems(): number {
        return this.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
    }

    // Method untuk update status
    markAsPaid(): void {
        this.paymentStatus = PaymentStatus.PAID;
        this.paidAt = new Date();
    }

    markAsShipped(trackingNumber?: string): void {
        this.status = OrderStatus.SHIPPED;
        this.shippedAt = new Date();
        if (trackingNumber) {
            this.trackingNumber = trackingNumber;
        }
    }

    markAsDelivered(): void {
        this.status = OrderStatus.DELIVERED;
        this.deliveredAt = new Date();
    }

    markAsCancelled(): void {
        this.status = OrderStatus.CANCELLED;
        this.cancelledAt = new Date();
    }
}