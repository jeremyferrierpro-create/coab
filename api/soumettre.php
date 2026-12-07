<?php
// Réception des formulaires COAB (accueillant, jeune, prescripteur).
// Stockage : data/demandes-<type>.jsonl + data/demandes.csv (export Excel/CSV)
// Notification : email à coab.ariege@gmail.com
declare(strict_types=1);

session_start();

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");

const TYPES_VALIDES = ["accueillant", "jeune", "prescripteur", "contact"];
const EMAIL_NOTIFICATION = "coab.ariege@gmail.com";
const CONSERVATION_ANNEES = 2;

function repondre(int $code, array $payload): void
{
    http_response_code($code);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER["REQUEST_METHOD"] ?? "") !== "POST") {
    repondre(405, ["ok" => false, "error" => "Méthode non autorisée."]);
}

// --- CSRF ---
$jeton = $_SERVER["HTTP_X_CSRF_TOKEN"] ?? "";
$session = $_SESSION["csrf_token"] ?? "";
if ($session === "" || !hash_equals($session, (string) $jeton)) {
    repondre(403, ["ok" => false, "error" => "Jeton de sécurité invalide, rechargez la page."]);
}

// --- Lecture du corps JSON ---
$brut = file_get_contents("php://input");
$payload = json_decode((string) $brut, true);
if (!is_array($payload)) {
    repondre(400, ["ok" => false, "error" => "Données invalides."]);
}

$type = $payload["type"] ?? "";
if (!in_array($type, TYPES_VALIDES, true)) {
    repondre(400, ["ok" => false, "error" => "Type de demande inconnu."]);
}

$champs = $payload["fields"] ?? [];
if (!is_array($champs)) {
    repondre(400, ["ok" => false, "error" => "Champs invalides."]);
}

// --- Honeypot anti-spam : on fait semblant d'accepter ---
if (trim((string) ($champs["website"] ?? "")) !== "") {
    repondre(200, ["ok" => true, "reference" => "OK"]);
}

// --- Nettoyage des champs ---
function nettoyer($valeur)
{
    if (is_array($valeur)) {
        return array_map("nettoyer", $valeur);
    }
    if (!is_string($valeur) && !is_numeric($valeur)) {
        return null;
    }
    $txt = trim(strip_tags((string) $valeur));
    return mb_substr($txt, 0, 5000);
}

$champs = array_map("nettoyer", $champs);

// --- Consentement obligatoire ---
$consentement = $champs["consentement_rgpd"] ?? $champs["attestation"] ?? null;
$consentOk = is_array($consentement)
    ? in_array("oui", $consentement, true)
    : in_array((string) $consentement, ["oui", "1", "on", "true"], true);
if (!$consentOk) {
    repondre(422, ["ok" => false, "error" => "Le consentement est obligatoire."]);
}

// --- Référence + horodatage ---
$reference = strtoupper(substr($type, 0, 3)) . "-" . date("Ymd-His") . "-" . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
$dateReception = (new DateTimeImmutable("now", new DateTimeZone("Europe/Paris")))->format("Y-m-d H:i:s");

$entree = [
    "reference" => $reference,
    "type" => $type,
    "date_reception" => $dateReception,
    "ip" => $_SERVER["REMOTE_ADDR"] ?? "",
    "user_agent" => mb_substr((string) ($_SERVER["HTTP_USER_AGENT"] ?? ""), 0, 255),
    "champs" => $champs,
];

// --- Stockage JSONL ---
$dossierData = dirname(__DIR__) . DIRECTORY_SEPARATOR . "data";
if (!is_dir($dossierData)) {
    mkdir($dossierData, 0775, true);
}

$fichierJsonl = $dossierData . DIRECTORY_SEPARATOR . "demandes-" . $type . ".jsonl";
$ligne = json_encode($entree, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . PHP_EOL;
if (file_put_contents($fichierJsonl, $ligne, FILE_APPEND | LOCK_EX) === false) {
    repondre(500, ["ok" => false, "error" => "Impossible d'enregistrer la demande."]);
}

// --- Export CSV (union des colonnes connues) ---
try {
    genererCsv($dossierData);
} catch (Throwable $e) {
    error_log("COAB CSV: " . $e->getMessage());
}

// --- Notification email ---
try {
    envoyerEmail($type, $reference, $dateReception, $champs);
} catch (Throwable $e) {
    error_log("COAB mail: " . $e->getMessage());
}

repondre(200, ["ok" => true, "reference" => $reference]);

/* ---------------------------------------------------------------------- */

function genererCsv(string $dossierData): void
{
    $lignes = [];
    $colonnes = [];

    foreach (glob($dossierData . DIRECTORY_SEPARATOR . "demandes-*.jsonl") ?: [] as $f) {
        $fh = fopen($f, "r");
        if (!$fh) continue;
        while (($ligne = fgets($fh)) !== false) {
            $obj = json_decode($ligne, true);
            if (!is_array($obj)) continue;
            $plat = [
                "reference" => $obj["reference"] ?? "",
                "type" => $obj["type"] ?? "",
                "date_reception" => $obj["date_reception"] ?? "",
            ];
            foreach (($obj["champs"] ?? []) as $k => $v) {
                $plat[$k] = is_array($v) ? implode(" | ", $v) : (string) $v;
                $colonnes[$k] = true;
            }
            $lignes[] = $plat;
        }
        fclose($fh);
    }

    $clesFixes = ["reference", "type", "date_reception"];
    $clesDyn = array_keys($colonnes);
    sort($clesDyn);
    $entetes = array_merge($clesFixes, $clesDyn);

    $csv = fopen($dossierData . DIRECTORY_SEPARATOR . "demandes.csv", "w");
    if (!$csv) return;
    // BOM UTF-8 pour Excel
    fwrite($csv, "\xEF\xBB\xBF");
    fputcsv($csv, $entetes, ";", "\"", "");
    foreach ($lignes as $l) {
        $row = [];
        foreach ($entetes as $h) {
            $row[] = $l[$h] ?? "";
        }
        fputcsv($csv, $row, ";", "\"", "");
    }
    fclose($csv);
}

function envoyerEmail(string $type, string $reference, string $date, array $champs): void
{
    $libelles = [
        "accueillant" => "Demande d'accueil (personne qui propose un logement)",
        "jeune" => "Candidature jeune (recherche un logement)",
        "prescripteur" => "Orientation par un prescripteur",
        "contact" => "Message de contact",
    ];

    $resume = [];
    foreach ($champs as $k => $v) {
        if (is_array($v)) {
            $v = implode(", ", $v);
        }
        if ($v === "" || $v === null) continue;
        $resume[] = $k . " : " . $v;
    }

    $sujet = "[COAB] " . ($libelles[$type] ?? $type) . " — " . $reference;
    $corps = "Nouvelle demande reçue sur le site COAB.\n\n"
        . "Type : " . ($libelles[$type] ?? $type) . "\n"
        . "Référence : " . $reference . "\n"
        . "Date : " . $date . "\n\n"
        . "--- Réponses ---\n"
        . implode("\n", $resume) . "\n\n"
        . "Export CSV : data/demandes.csv (dossier du site)\n"
        . "Conservation : " . CONSERVATION_ANNEES . " ans maximum sans contact.\n";

    $headers = [
        "From: COAB Site <no-reply@" . ($_SERVER["HTTP_HOST"] ?? "localhost") . ">",
        "Content-Type: text/plain; charset=utf-8",
        "Reply-To: coab.ariege@gmail.com",
    ];

    @mail(EMAIL_NOTIFICATION, "=?UTF-8?B?" . base64_encode($sujet) . "?=", $corps, implode("\r\n", $headers));
}
