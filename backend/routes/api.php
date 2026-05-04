<?php

use App\Http\Controllers\Api\CheckoutController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\OfferteController;
use Illuminate\Support\Facades\Route;

// Public API endpoints (called from Next.js frontend)
Route::post('/checkout', [CheckoutController::class, 'store']);
Route::post('/contact', [ContactController::class, 'store']);
Route::post('/offerte', [OfferteController::class, 'store']);

// Mollie webhook (unauthenticated, called by Mollie servers)
Route::post('/webhook/mollie', [CheckoutController::class, 'webhook']);
