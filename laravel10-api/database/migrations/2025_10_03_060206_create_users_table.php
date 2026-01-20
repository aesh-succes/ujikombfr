<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id(); // kolom id auto increment
            $table->string('name'); // nama user
            $table->string('email')->unique(); // email unik
            $table->string('password'); // password
            $table->enum('role', ['admin', 'siswa'])->default('siswa');
            $table->rememberToken(); // token untuk "remember me"
            $table->timestamps(); // created_at & updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
