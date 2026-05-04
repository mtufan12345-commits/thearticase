<?php

namespace App\Models;

use App\Mail\OrderShipped;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class Order extends Model
{
    protected $fillable = [
        'order_id',
        'mollie_payment_id',
        'status',
        'case_type',
        'three_d_print',
        'design_type',
        'amount',
        'customer_name',
        'customer_email',
        'customer_phone',
        'phone_model',
        'shipping_address',
        'notes',
        'paid_at',
        'shipped_at',
        'design_image_url',
        'payment_method',
        'consumer_name',
    ];

    protected function casts(): array
    {
        return [
            'three_d_print' => 'boolean',
            'amount' => 'decimal:2',
            'paid_at' => 'datetime',
            'shipped_at' => 'datetime',
        ];
    }

    public function isPaid(): bool
    {
        return $this->status === 'paid';
    }

    public function isShipped(): bool
    {
        return $this->status === 'shipped';
    }

    public function markAsPaid(): void
    {
        $this->update([
            'status' => 'paid',
            'paid_at' => now(),
        ]);
    }

    public function markAsShipped(?string $trackTrace = null): void
    {
        $this->update([
            'status' => 'shipped',
            'shipped_at' => now(),
        ]);

        if ($this->customer_email) {
            try {
                Mail::to($this->customer_email)->send(new OrderShipped($this, $trackTrace));
            } catch (\Exception $e) {
                Log::error('Shipped email failed', ['order' => $this->order_id, 'error' => $e->getMessage()]);
            }
        }
    }
}
