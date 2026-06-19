<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class AddressFactory extends Factory
{
    protected $model = \App\Models\Address::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'address_type' => fake()->randomElement(['home', 'office']),
            'door_street' => fake()->streetAddress(),
            'landmark' => fake()->secondaryAddress(),
            'city' => fake()->city(),
            'state' => fake()->state(),
            'country' => fake()->country(),
            'primary' => true,
        ];
    }
}
