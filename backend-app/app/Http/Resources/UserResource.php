<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'user_name' => $this->user_name,
            'mobile' => $this->mobile,
            'dob' => $this->dob?->format('Y-m-d'),
            'gender' => $this->gender,
            'addresses' => $this->addresses->map(fn ($a) => [
                'id' => $a->id,
                'address_type' => $a->address_type,
                'door_street' => $a->door_street,
                'landmark' => $a->landmark,
                'city' => $a->city,
                'state' => $a->state,
                'country' => $a->country,
                'primary' => $a->primary,
            ]),
        ];
    }
}
