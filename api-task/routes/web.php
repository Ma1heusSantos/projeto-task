<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'message' => 'API Laravel com JWT',
        'version' => '1.0.0'
    ]);
});


