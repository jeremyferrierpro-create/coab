<?php
// Endpoint public : informations du site (coordonnées, communes, formulaires).
// Permet au JS de ne plus dupliquer ces données en dur dans les pages.
declare(strict_types=1);

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: public, max-age=300");

$config = require dirname(__DIR__) . DIRECTORY_SEPARATOR . "config" . DIRECTORY_SEPARATOR . "site.php";

echo json_encode($config, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
