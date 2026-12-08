<?php
// Lecture des demandes reçues via api/soumettre.php (JSONL dans data/).
// Utilisé par l'admin pour afficher les candidatures du site public.
// TODO Phase B : remplacer par un contrôleur authentifié + base de données.
declare(strict_types=1);

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");

$dossierData = dirname(__DIR__) . DIRECTORY_SEPARATOR . "data";
$demandes = [];

foreach (glob($dossierData . DIRECTORY_SEPARATOR . "demandes-*.jsonl") ?: [] as $fichier) {
    $fh = fopen($fichier, "r");
    if (!$fh) continue;
    while (($ligne = fgets($fh)) !== false) {
        $obj = json_decode($ligne, true);
        if (!is_array($obj)) continue;
        // Ne jamais exposer ip / user_agent dans l'interface.
        unset($obj["ip"], $obj["user_agent"]);
        $demandes[] = $obj;
    }
    fclose($fh);
}

usort($demandes, fn($a, $b) => strcmp((string) ($b["date_reception"] ?? ""), (string) ($a["date_reception"] ?? "")));

echo json_encode(["ok" => true, "demandes" => $demandes], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
