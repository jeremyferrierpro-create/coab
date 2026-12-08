<?php
// Contenu du site public gérable depuis l'admin (témoignages, photos, vidéos).
// Stockage provisoire : data/contenu-site.json — sera remplacé par la base
// de données lors de la migration MVC (Phase B).
// GET  → contenu public (tout le monde)
// POST → mise à jour (admin ; authentification à ajouter en Phase B)
declare(strict_types=1);

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");

$dossierData = dirname(__DIR__) . DIRECTORY_SEPARATOR . "data";
$fichier = $dossierData . DIRECTORY_SEPARATOR . "contenu-site.json";

function contenuParDefaut(): array
{
    return [
        "temoignages" => [
            [
                "id" => "tem-1",
                "titre" => "Catherine & Jérémy",
                "meta" => "En cohabitation depuis 2026",
                "actif" => true,
                "citations" => [
                    ["texte" => "J'ai connu COAB en juin 2026 après avoir été mis à l'abri par les services sociaux. Après un entretien, une visite chez Catherine, nous avons accrochés. COAB nous a mis en relation et nous a suivi tout le long de la cohabitation.", "auteur" => "Jérémy", "role" => "accueilli, 44 ans", "surligne" => false],
                    ["texte" => "J'apprécie d'avoir de la compagnie et de pouvoir ponctuellement rendre service. COAB me permet de le faire avec moins de stress. Merci à COAB d'exister.", "auteur" => "Catherine", "role" => "accueillante, 62 ans", "surligne" => true]
                ]
            ]
        ],
        "photos" => [
            ["cle" => "pourquoi", "src" => "assets/img/pourquoi-binome.png", "alt" => "Un jeune et une accueillante souriants côte à côte", "legende" => ""]
        ],
        "videos" => [],
        "bandeau" => [
            "titre" => "",
            "texte" => "",
            "lien_libelle" => "",
            "lien_url" => ""
        ]
    ];
}

function chargerContenu(string $fichier): array
{
    if (!is_file($fichier)) {
        return contenuParDefaut();
    }
    $data = json_decode((string) file_get_contents($fichier), true);
    return is_array($data) ? array_replace_recursive(contenuParDefaut(), $data) : contenuParDefaut();
}

$methode = $_SERVER["REQUEST_METHOD"] ?? "GET";

if ($methode === "GET") {
    echo json_encode(chargerContenu($fichier), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if ($methode !== "POST") {
    http_response_code(405);
    echo json_encode(["ok" => false, "error" => "Méthode non autorisée."]);
    exit;
}

// TODO Phase B : exiger une session admin authentifiée avant d'écrire.
$brut = file_get_contents("php://input");
$payload = json_decode((string) $brut, true);
if (!is_array($payload)) {
    http_response_code(400);
    echo json_encode(["ok" => false, "error" => "JSON invalide."]);
    exit;
}

// Nettoyage minimal : on conserve la structure connue, tout en texte borné.
function nettoyerTexte($v, int $max = 5000): string
{
    return mb_substr(trim(strip_tags((string) $v)), 0, $max);
}

$contenu = chargerContenu($fichier);

if (isset($payload["temoignages"]) && is_array($payload["temoignages"])) {
    $temoignages = [];
    foreach ($payload["temoignages"] as $t) {
        if (!is_array($t)) continue;
        $citations = [];
        foreach (($t["citations"] ?? []) as $c) {
            if (!is_array($c) || trim((string) ($c["texte"] ?? "")) === "") continue;
            $citations[] = [
                "texte" => nettoyerTexte($c["texte"] ?? "", 3000),
                "auteur" => nettoyerTexte($c["auteur"] ?? "", 120),
                "role" => nettoyerTexte($c["role"] ?? "", 120),
                "surligne" => !empty($c["surligne"])
            ];
        }
        if (!$citations) continue;
        $temoignages[] = [
            "id" => nettoyerTexte($t["id"] ?? "", 60) ?: uniqid("tem-"),
            "titre" => nettoyerTexte($t["titre"] ?? "", 160),
            "meta" => nettoyerTexte($t["meta"] ?? "", 160),
            "actif" => !isset($t["actif"]) || !empty($t["actif"]),
            "citations" => $citations
        ];
    }
    $contenu["temoignages"] = $temoignages;
}

if (isset($payload["photos"]) && is_array($payload["photos"])) {
    $photos = [];
    foreach ($payload["photos"] as $p) {
        if (!is_array($p) || trim((string) ($p["src"] ?? "")) === "") continue;
        $photos[] = [
            "cle" => nettoyerTexte($p["cle"] ?? "", 60),
            "src" => nettoyerTexte($p["src"] ?? "", 500),
            "alt" => nettoyerTexte($p["alt"] ?? "", 300),
            "legende" => nettoyerTexte($p["legende"] ?? "", 300)
        ];
    }
    $contenu["photos"] = $photos;
}

if (isset($payload["videos"]) && is_array($payload["videos"])) {
    $videos = [];
    foreach ($payload["videos"] as $v) {
        if (!is_array($v) || trim((string) ($v["url"] ?? "")) === "") continue;
        $videos[] = [
            "id" => nettoyerTexte($v["id"] ?? "", 60) ?: uniqid("vid-"),
            "titre" => nettoyerTexte($v["titre"] ?? "", 160),
            "url" => nettoyerTexte($v["url"] ?? "", 500),
            "actif" => !isset($v["actif"]) || !empty($v["actif"])
        ];
    }
    $contenu["videos"] = $videos;
}

if (isset($payload["bandeau"]) && is_array($payload["bandeau"])) {
    $b = $payload["bandeau"];
    $contenu["bandeau"] = [
        "titre" => nettoyerTexte($b["titre"] ?? "", 200),
        "texte" => nettoyerTexte($b["texte"] ?? "", 1000),
        "lien_libelle" => nettoyerTexte($b["lien_libelle"] ?? "", 120),
        "lien_url" => nettoyerTexte($b["lien_url"] ?? "", 500)
    ];
}

if (!is_dir($dossierData)) {
    mkdir($dossierData, 0775, true);
}

$json = json_encode($contenu, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
if (file_put_contents($fichier, $json, LOCK_EX) === false) {
    http_response_code(500);
    echo json_encode(["ok" => false, "error" => "Impossible d'enregistrer le contenu."]);
    exit;
}

echo json_encode(["ok" => true]);
