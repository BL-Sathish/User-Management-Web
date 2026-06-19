<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreUserRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'user_name' => ['required', 'string', 'max:150'],
            'mobile' => ['required', 'digits:10', 'unique:users,mobile'],
            'dob' => ['required', 'date'],
            'gender' => ['required', 'in:Male,Female,Other'],

            'addresses' => ['nullable', 'array'],
            'addresses.*.address_type' => ['required_with:addresses', 'string', 'max:30'],
            'addresses.*.door_street' => ['nullable', 'string', 'max:255'],
            'addresses.*.landmark' => ['nullable', 'string', 'max:255'],
            'addresses.*.city' => ['nullable', 'string', 'max:100'],
            'addresses.*.state' => ['nullable', 'string', 'max:100'],
            'addresses.*.country' => ['nullable', 'string', 'max:100'],
            'addresses.*.primary' => ['nullable', 'boolean'],
        ];
    }
}
