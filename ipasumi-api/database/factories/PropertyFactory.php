<?php

namespace Database\Factories;

use App\Models\Property;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Property>
 */
class PropertyFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            "title" => $this->faker->word(),
            "description" => $this->faker->sentence(20),
            "user_id" => User::factory(),
            "address" => $this->faker->sentence(4),
            "price" => $this->faker->randomNumber(5)
        ];
    }
}
