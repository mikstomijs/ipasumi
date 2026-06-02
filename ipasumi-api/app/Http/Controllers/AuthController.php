<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;


class AuthController extends Controller
{
    public function register(Request $r)
    {
            $validated = $r->validate([
            "name" => ["required", "string", "max:255"],
            "email" => ["required", "email", Rule::unique('users', 'email')],
            "password" => ["required", Password::min(6)->numbers()->letters()->symbols(), "confirmed"]
        ]);
      
        $user = User::create($validated);
            Auth::login($user);

        return response()->json($user, 201);
    }

    public function login(Request $r)
    {
        $validated = $r->validate([
            "email" => ["required", "email"],
            "password" => ["required"]
        ]);  

        if (!Auth::attempt($validated)) {
            throw ValidationException::withMessages([
                "email" => "Nepareizs epasts vai parole"
            ]);
        }
        $r->session()->regenerate();

        return response()->json(Auth::user());
    }

    public function logout(Request $request)
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return response()->json(['message' => 'Logged out']);
    }

    public function user(Request $request)
    {
        return response()->json($request->user());
    }
}