<?php
// Source de vérité unique des informations publiques du site COAB.
// Consommée par api/site.php (JSON pour le frontend) et par le backend PHP.
// En Phase B (MVC), cette config sera injectée dans les vues et les emails.
declare(strict_types=1);

return [
    "association" => [
        "nom" => "COAB — Cohabitation intergénérationnelle solidaire",
        "nom_court" => "COAB",
        "email" => "coab.ariege@gmail.com",
        "telephone_display" => "06 50 77 46 27",
        "telephone_e164" => "+33650774627",
        "url" => "https://coab-ariege.fr/",
        "zone" => "Ariège (09), Occitanie",
    ],
    "conservation_donnees_annees" => 2,
    "communes" => [
        "Foix", "Pamiers", "Lavelanet", "Mirepoix", "Saint-Girons",
        "Saverdun", "Tarascon-sur-Ariège", "Mazères", "Varilhes",
        "La Tour-du-Crieu",
    ],
    "formulaires" => [
        "accueillant" => "formulaire-accueillants.html",
        "jeune" => "formulaire-jeunes.html",
        "prescripteur" => "formulaire-prescripteurs.html",
    ],
];
