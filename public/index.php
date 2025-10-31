<?php
declare(strict_types=1);

// Simple PHP front controller implementing the existing API in PHP

// CORS and JSON helpers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function read_json_body(): array {
    $input = file_get_contents('php://input');
    if ($input === false || $input === '') {
        return [];
    }
    $data = json_decode($input, true);
    return is_array($data) ? $data : [];
}

function json_response($data, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json');
    echo json_encode($data, JSON_UNESCAPED_SLASHES);
}

// Env
$SUPABASE_URL = getenv('SUPABASE_URL') ?: '';
$SUPABASE_SERVICE_ROLE_KEY = getenv('SUPABASE_SERVICE_ROLE_KEY') ?: '';
$SUPABASE_DB_URI = getenv('SUPABASE_DB_URI') ?: getenv('DATABASE_URL') ?: '';

// Database (for kv_store_abd19537)
function db_connect(): ?PDO {
    static $pdo = null;
    if ($pdo !== null) {
        return $pdo;
    }
    $dsn = getenv('SUPABASE_DB_URI') ?: getenv('DATABASE_URL') ?: '';
    if ($dsn === '') {
        return null;
    }
    // Normalize DSN for pgsql
    // Accept formats like postgres://user:pass@host:port/db
    if (strpos($dsn, 'postgres://') === 0) {
        $url = parse_url($dsn);
        $host = $url['host'] ?? 'localhost';
        $port = $url['port'] ?? 5432;
        $user = $url['user'] ?? '';
        $pass = $url['pass'] ?? '';
        $db   = ltrim($url['path'] ?? '', '/');
        $dsn = "pgsql:host={$host};port={$port};dbname={$db};sslmode=require";
        $pdo = new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        ]);
    } else if (strpos($dsn, 'pgsql:') === 0) {
        $pdo = new PDO($dsn, null, null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        ]);
    }
    return $pdo;
}

// KV helpers
function kv_set(string $key, $value): void {
    $pdo = db_connect();
    if (!$pdo) throw new RuntimeException('Database not configured');
    $stmt = $pdo->prepare('insert into kv_store_abd19537 (key, value) values (:k, :v::jsonb)
                            on conflict (key) do update set value = excluded.value');
    $stmt->execute([':k' => $key, ':v' => json_encode($value)]);
}

function kv_get(string $key) {
    $pdo = db_connect();
    if (!$pdo) throw new RuntimeException('Database not configured');
    $stmt = $pdo->prepare('select value from kv_store_abd19537 where key = :k');
    $stmt->execute([':k' => $key]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$row) return null;
    return json_decode($row['value'], true);
}

function kv_del(string $key): void {
    $pdo = db_connect();
    if (!$pdo) throw new RuntimeException('Database not configured');
    $stmt = $pdo->prepare('delete from kv_store_abd19537 where key = :k');
    $stmt->execute([':k' => $key]);
}

function kv_get_by_prefix(string $prefix): array {
    $pdo = db_connect();
    if (!$pdo) throw new RuntimeException('Database not configured');
    $stmt = $pdo->prepare("select value from kv_store_abd19537 where key like :p");
    $stmt->execute([':p' => $prefix . '%']);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    return array_values(array_map(fn($r) => json_decode($r['value'], true), $rows));
}

// Supabase HTTP helpers (Auth/Admin/Storage)
function http_json(string $method, string $url, array $headers = [], $body = null): array {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $h = [];
    foreach ($headers as $k => $v) {
        $h[] = $k . ': ' . $v;
    }
    $payload = null;
    if ($body !== null) {
        $payload = is_string($body) ? $body : json_encode($body);
        $h[] = 'Content-Type: application/json';
        curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
    }
    curl_setopt($ch, CURLOPT_HTTPHEADER, $h);
    $resp = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    if ($resp === false) {
        $err = curl_error($ch);
        curl_close($ch);
        return [null, $status ?: 500, $err];
    }
    curl_close($ch);
    return [json_decode($resp, true), $status, null];
}

function supabase_admin_create_user(string $email, ?string $password, array $user_metadata, bool $email_confirm): array {
    $url = rtrim(getenv('SUPABASE_URL'), '/') . '/auth/v1/admin/users';
    $headers = [
        'apikey' => getenv('SUPABASE_SERVICE_ROLE_KEY'),
        'Authorization' => 'Bearer ' . getenv('SUPABASE_SERVICE_ROLE_KEY'),
    ];
    $body = [
        'email' => $email,
        'email_confirm' => $email_confirm,
        'user_metadata' => $user_metadata,
    ];
    if ($password !== null) $body['password'] = $password;
    return http_json('POST', $url, $headers, $body);
}

function supabase_auth_sign_in_password(string $email, string $password): array {
    $url = rtrim(getenv('SUPABASE_URL'), '/') . '/auth/v1/token?grant_type=password';
    $headers = [
        'apikey' => getenv('SUPABASE_SERVICE_ROLE_KEY'),
        'Authorization' => 'Bearer ' . getenv('SUPABASE_SERVICE_ROLE_KEY'),
    ];
    $body = [ 'email' => $email, 'password' => $password ];
    return http_json('POST', $url, $headers, $body);
}

function supabase_auth_get_user(string $access_token): array {
    $url = rtrim(getenv('SUPABASE_URL'), '/') . '/auth/v1/user';
    $headers = [
        'apikey' => getenv('SUPABASE_SERVICE_ROLE_KEY'),
        'Authorization' => 'Bearer ' . $access_token,
    ];
    return http_json('GET', $url, $headers, null);
}

function supabase_admin_update_user(string $id, array $payload): array {
    $url = rtrim(getenv('SUPABASE_URL'), '/') . '/auth/v1/admin/users/' . rawurlencode($id);
    $headers = [
        'apikey' => getenv('SUPABASE_SERVICE_ROLE_KEY'),
        'Authorization' => 'Bearer ' . getenv('SUPABASE_SERVICE_ROLE_KEY'),
    ];
    return http_json('PUT', $url, $headers, $payload);
}

function supabase_storage_upload(string $bucket, string $path, string $mime, string $bytes): array {
    $url = rtrim(getenv('SUPABASE_URL'), '/') . '/storage/v1/object/' . rawurlencode($bucket) . '/' . $path;
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'apikey: ' . getenv('SUPABASE_SERVICE_ROLE_KEY'),
        'Authorization: Bearer ' . getenv('SUPABASE_SERVICE_ROLE_KEY'),
        'Content-Type: ' . $mime,
        'x-upsert: false'
    ]);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $bytes);
    $resp = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    if ($resp === false) {
        $err = curl_error($ch);
        curl_close($ch);
        return [null, $status ?: 500, $err];
    }
    curl_close($ch);
    return [$resp !== '' ? json_decode($resp, true) : null, $status, null];
}

// Verify user from Authorization header
function verify_user_from_request(): array {
    $auth = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (stripos($auth, 'Bearer ') !== 0) {
        return [null, 'No token provided'];
    }
    $token = trim(substr($auth, 7));
    [$user, $status] = supabase_auth_get_user($token);
    if ($status !== 200 || !$user || !isset($user['user'])) {
        return [null, 'Invalid or expired token'];
    }
    return [$user['user'], null];
}

// Routing
$method = $_SERVER['REQUEST_METHOD'];
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Health
if ($method === 'GET' && $uri === '/make-server-abd19537/health') {
    json_response([ 'status' => 'ok', 'timestamp' => gmdate('c') ]);
    exit;
}

// Signup
if ($method === 'POST' && $uri === '/make-server-abd19537/signup') {
    $body = read_json_body();
    $name = $body['name'] ?? null;
    $email = $body['email'] ?? null;
    $password = $body['password'] ?? null;
    $country = $body['country'] ?? null;
    if (!$name || !$email || !$password || !$country) {
        json_response(['error' => 'Missing required fields'], 400);
        exit;
    }
    $verificationCode = strval(random_int(100000, 999999));
    [$data, $status] = supabase_admin_create_user($email, $password, [
        'name' => $name,
        'role' => 'user',
        'country' => $country,
        'verified' => false,
    ], false);
    if ($status >= 400) {
        json_response(['error' => $data['message'] ?? 'Failed to create user'], 400);
        exit;
    }
    $id = $data['id'] ?? ($data['user']['id'] ?? null);
    kv_set('verification:' . $email, [
        'code' => $verificationCode,
        'expiresAt' => gmdate('c', time() + 600),
    ]);
    kv_set('user:' . $email, [
        'id' => $id,
        'name' => $name,
        'email' => $email,
        'role' => 'user',
        'country' => $country,
        'verified' => false,
        'createdAt' => gmdate('c'),
    ]);
    json_response([
        'success' => true,
        'message' => 'Verification code sent to your email',
        'verificationCode' => $verificationCode,
        'user' => [
            'email' => $email,
            'name' => $name,
            'role' => 'user',
            'country' => $country,
            'verified' => false,
        ],
    ]);
    exit;
}

// Verify email
if ($method === 'POST' && $uri === '/make-server-abd19537/verify-email') {
    $body = read_json_body();
    $email = $body['email'] ?? null;
    $code = $body['code'] ?? null;
    if (!$email || !$code) {
        json_response(['error' => 'Email and code required'], 400);
        exit;
    }
    $verification = kv_get('verification:' . $email);
    if (!$verification) {
        json_response(['error' => 'Verification code expired or invalid'], 400);
        exit;
    }
    if (($verification['code'] ?? '') !== $code) {
        json_response(['error' => 'Invalid verification code'], 400);
        exit;
    }
    if (strtotime(gmdate('c')) > strtotime($verification['expiresAt'])) {
        kv_del('verification:' . $email);
        json_response(['error' => 'Verification code expired'], 400);
        exit;
    }
    $userData = kv_get('user:' . $email);
    if (!$userData) {
        json_response(['error' => 'User not found'], 404);
        exit;
    }
    $userData['verified'] = true;
    kv_set('user:' . $email, $userData);
    supabase_admin_update_user($userData['id'], [
        'email_confirm' => true,
        'user_metadata' => $userData,
    ]);
    kv_del('verification:' . $email);
    json_response(['success' => true, 'message' => 'Email verified successfully']);
    exit;
}

// Login (password)
if ($method === 'POST' && $uri === '/make-server-abd19537/login') {
    $body = read_json_body();
    $email = $body['email'] ?? null;
    $password = $body['password'] ?? null;
    $role = $body['role'] ?? null;
    if (!$email || !$password) {
        json_response(['error' => 'Email and password required'], 400);
        exit;
    }
    [$auth, $status] = supabase_auth_sign_in_password($email, $password);
    if ($status >= 400) {
        json_response(['error' => 'Invalid credentials'], 401);
        exit;
    }
    $userData = kv_get('user:' . $email);
    if (!$userData) {
        json_response(['error' => 'User data not found'], 404);
        exit;
    }
    if (($userData['role'] ?? 'user') === 'user' && !($userData['verified'] ?? false)) {
        json_response(['error' => 'Please verify your email before logging in', 'verified' => false], 401);
        exit;
    }
    if ($role && ($userData['role'] ?? null) !== $role) {
        json_response(['error' => 'Invalid credentials for this role'], 401);
        exit;
    }
    json_response([
        'success' => true,
        'accessToken' => $auth['access_token'] ?? ($auth['session']['access_token'] ?? null),
        'user' => [
            'email' => $userData['email'] ?? $email,
            'name' => $userData['name'] ?? '',
            'role' => $userData['role'] ?? 'user',
            'country' => $userData['country'] ?? '',
            'verified' => $userData['verified'] ?? false,
        ],
    ]);
    exit;
}

// Create admin user
if ($method === 'POST' && $uri === '/make-server-abd19537/create-admin') {
    $body = read_json_body();
    $name = $body['name'] ?? null;
    $email = $body['email'] ?? null;
    $password = $body['password'] ?? null;
    $country = $body['country'] ?? null;
    $adminAccessCode = $body['adminAccessCode'] ?? null;
    if (!$name || !$email || !$password || !$country || !$adminAccessCode) {
        json_response(['error' => 'Missing required fields including admin access code'], 400);
        exit;
    }
    $ADMIN_SECRET_CODE = 'ADMIN-NEWS-2025-SECURE';
    if ($adminAccessCode !== $ADMIN_SECRET_CODE) {
        json_response(['error' => 'Invalid admin access code'], 403);
        exit;
    }
    [$data, $status] = supabase_admin_create_user($email, $password, [
        'name' => $name,
        'role' => 'admin',
        'country' => $country,
        'verified' => true,
    ], true);
    if ($status >= 400) {
        json_response(['error' => $data['message'] ?? 'Failed to create admin'], 400);
        exit;
    }
    $id = $data['id'] ?? ($data['user']['id'] ?? null);
    $adminLinkToken = 'admin-' . time() . '-' . substr(bin2hex(random_bytes(6)), 0, 9);
    kv_set('user:' . $email, [
        'id' => $id,
        'name' => $name,
        'email' => $email,
        'role' => 'admin',
        'country' => $country,
        'verified' => true,
        'adminLinkToken' => $adminLinkToken,
        'createdAt' => gmdate('c'),
    ]);
    json_response([
        'success' => true,
        'admin' => [
            'email' => $email,
            'name' => $name,
            'role' => 'admin',
            'country' => $country,
            'adminLinkToken' => $adminLinkToken,
        ],
        'adminAccessLink' => '/admin?token=' . urlencode($adminLinkToken),
    ]);
    exit;
}

// Verify admin link
if ($method === 'POST' && $uri === '/make-server-abd19537/verify-admin-access') {
    $body = read_json_body();
    $token = $body['token'] ?? null;
    $email = $body['email'] ?? null;
    if (!$token || !$email) {
        json_response(['error' => 'Token and email required'], 400);
        exit;
    }
    $userData = kv_get('user:' . $email);
    if (!$userData || ($userData['role'] ?? '') !== 'admin') {
        json_response(['error' => 'Not an admin account'], 403);
        exit;
    }
    if (($userData['adminLinkToken'] ?? '') !== $token) {
        json_response(['error' => 'Invalid admin access token'], 403);
        exit;
    }
    json_response(['success' => true, 'valid' => true]);
    exit;
}

// Get news
if ($method === 'GET' && $uri === '/make-server-abd19537/news') {
    $country = $_GET['country'] ?? null;
    $location = $_GET['location'] ?? null;
    $status = $_GET['status'] ?? 'approved';
    $news = kv_get_by_prefix('news:');
    $filtered = array_values(array_filter($news, function ($item) use ($country, $location, $status) {
        if ($country && (($item['country'] ?? null) !== $country)) return false;
        if ($location && (($item['location'] ?? null) !== $location)) return false;
        if ($status && (($item['status'] ?? null) !== $status)) return false;
        return true;
    }));
    usort($filtered, function ($a, $b) {
        return strtotime($b['updatedAt'] ?? $b['createdAt'] ?? 'now') <=> strtotime($a['updatedAt'] ?? $a['createdAt'] ?? 'now');
    });
    // Note: Signed storage URLs can be generated client-side if needed. For parity, we keep storage: paths.
    json_response(['news' => $filtered]);
    exit;
}

// Submit news (auth required)
if ($method === 'POST' && $uri === '/make-server-abd19537/news') {
    [$user, $err] = verify_user_from_request();
    if ($err || !$user) {
        json_response(['error' => 'Unauthorized'], 401);
        exit;
    }
    $email = $user['email'] ?? '';
    $userData = kv_get('user:' . $email);
    if (!$userData) {
        json_response(['error' => 'User not found'], 404);
        exit;
    }
    $body = read_json_body();
    $title = $body['title'] ?? null;
    $description = $body['description'] ?? null;
    $category = $body['category'] ?? null;
    $location = $body['location'] ?? null;
    $imageUrl = $body['imageUrl'] ?? '';
    $videoUrl = $body['videoUrl'] ?? '';
    $liveFeedUrl = $body['liveFeedUrl'] ?? '';
    if (!$title || !$description || !$category || !$location) {
        json_response(['error' => 'Missing required fields'], 400);
        exit;
    }
    $newsId = 'news:' . time() . '-' . substr(bin2hex(random_bytes(6)), 0, 9);
    $item = [
        'id' => $newsId,
        'title' => $title,
        'description' => $description,
        'category' => $category,
        'location' => $location,
        'country' => $userData['country'] ?? '',
        'authorEmail' => $email,
        'authorName' => $userData['name'] ?? '',
        'status' => 'pending',
        'imageUrl' => $imageUrl,
        'videoUrl' => $videoUrl,
        'liveFeedUrl' => $liveFeedUrl,
        'createdAt' => gmdate('c'),
        'updatedAt' => gmdate('c'),
    ];
    kv_set($newsId, $item);
    json_response(['success' => true, 'news' => $item]);
    exit;
}

// Upload media (auth required) — uses Supabase Storage
if ($method === 'POST' && $uri === '/make-server-abd19537/upload') {
    [$user, $err] = verify_user_from_request();
    if ($err || !$user) {
        json_response(['error' => 'Unauthorized'], 401);
        exit;
    }
    if (!isset($_FILES['file'])) {
        json_response(['error' => 'No file provided'], 400);
        exit;
    }
    $file = $_FILES['file'];
    if (($file['error'] ?? UPLOAD_ERR_OK) !== UPLOAD_ERR_OK) {
        json_response(['error' => 'Upload error'], 400);
        exit;
    }
    $name = $file['name'];
    $tmp = $file['tmp_name'];
    $mime = mime_content_type($tmp) ?: 'application/octet-stream';
    $timestamp = time();
    $random = substr(bin2hex(random_bytes(6)), 0, 9);
    $ext = pathinfo($name, PATHINFO_EXTENSION);
    $fileName = $timestamp . '-' . $random . ($ext ? ('.' . $ext) : '');
    $path = ($user['id'] ?? 'user') . '/' . $fileName;
    $bytes = file_get_contents($tmp);
    [$resp, $status, $e] = supabase_storage_upload('make-abd19537-media', $path, $mime, $bytes);
    if ($status >= 400) {
        json_response(['error' => 'Failed to upload file'], 500);
        exit;
    }
    json_response(['success' => true, 'url' => 'storage:' . $path, 'path' => $path]);
    exit;
}

// Approve news (admin)
if ($method === 'PATCH' && preg_match('#^/make-server-abd19537/news/([^/]+)/approve$#', $uri, $m)) {
    [$user, $err] = verify_user_from_request();
    if ($err || !$user) {
        json_response(['error' => 'Unauthorized'], 401);
        exit;
    }
    $adminData = kv_get('user:' . ($user['email'] ?? ''));
    if (!$adminData || ($adminData['role'] ?? '') !== 'admin') {
        json_response(['error' => 'Admin access required'], 403);
        exit;
    }
    $id = $m[1];
    $news = kv_get('news:' . $id);
    if (!$news) {
        json_response(['error' => 'News not found'], 404);
        exit;
    }
    if (($news['country'] ?? '') !== ($adminData['country'] ?? '')) {
        json_response(['error' => 'Cannot approve news from other countries'], 403);
        exit;
    }
    $news['status'] = 'approved';
    $news['approvedBy'] = $user['email'] ?? '';
    $news['approvedAt'] = gmdate('c');
    $news['updatedAt'] = gmdate('c');
    kv_set('news:' . $id, $news);
    json_response(['success' => true, 'news' => $news]);
    exit;
}

// Reject news (admin)
if ($method === 'PATCH' && preg_match('#^/make-server-abd19537/news/([^/]+)/reject$#', $uri, $m)) {
    [$user, $err] = verify_user_from_request();
    if ($err || !$user) {
        json_response(['error' => 'Unauthorized'], 401);
        exit;
    }
    $adminData = kv_get('user:' . ($user['email'] ?? ''));
    if (!$adminData || ($adminData['role'] ?? '') !== 'admin') {
        json_response(['error' => 'Admin access required'], 403);
        exit;
    }
    $id = $m[1];
    $news = kv_get('news:' . $id);
    if (!$news) {
        json_response(['error' => 'News not found'], 404);
        exit;
    }
    if (($news['country'] ?? '') !== ($adminData['country'] ?? '')) {
        json_response(['error' => 'Cannot reject news from other countries'], 403);
        exit;
    }
    $news['status'] = 'rejected';
    $news['rejectedBy'] = $user['email'] ?? '';
    $news['rejectedAt'] = gmdate('c');
    $news['updatedAt'] = gmdate('c');
    kv_set('news:' . $id, $news);
    json_response(['success' => true, 'news' => $news]);
    exit;
}

// Fallback
json_response(['error' => 'Not Found'], 404);
exit;


