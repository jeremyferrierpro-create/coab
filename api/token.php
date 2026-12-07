<?php
// Jeton CSRF de session pour les formulaires COAB.
declare(strict_types=1);

session_start();

if (empty($_SESSION["csrf_token"])) {
    $_SESSION["csrf_token"] = bin2hex(random_bytes(32));
}

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");

echo json_encode(["token" => $_SESSION["csrf_token"]]);
