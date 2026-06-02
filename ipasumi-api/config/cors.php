<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie', 'login', 'logout', 'register' ],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['http://localhost:5173'],  // your frontend origin, NOT wildcard
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,  // ← must be true for cookies
];