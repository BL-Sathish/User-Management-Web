<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateUserRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $userId = $this->route('user')?->id;

        return [
            'user_name' => ['required', 'string', 'max:150'],
            'mobile' => ['required', 'digits:10', Rule::unique('users', 'mobile')->ignore($userId)],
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
