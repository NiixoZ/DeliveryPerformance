<?php

namespace App\Services;

use App\Models\Tournee;
use App\Support\Period;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

/**
 * Calcule les indicateurs de performance par livreur sur une période
 * et les compare aux objectifs définis dans config/performance.php.
 */
class PerformanceService
{
    public const ALERTE_TAUX_LIVRAISON = 'taux_livraison';

    public const ALERTE_TAUX_PHOTOS = 'taux_photos';

    public const ALERTE_DNR = 'dnr';

    /**
     * @param  array{taux_livraison_min: float, taux_photos_min: float, dnr_seuil: int}  $objectifs
     */
    public function __construct(private readonly array $objectifs) {}

    public function objectifs(): array
    {
        return $this->objectifs;
    }

    /**
     * Une ligne par livreur ayant au moins une tournée sur la période.
     */
    public function parLivreur(Period $period): Collection
    {
        return Tournee::query()
            ->surPeriode($period)
            ->join('livreurs', 'livreurs.id', '=', 'tournees.livreur_id')
            ->groupBy('tournees.livreur_id', 'livreurs.nom', 'livreurs.actif')
            ->orderBy('livreurs.nom')
            ->get([
                'tournees.livreur_id',
                'livreurs.nom',
                'livreurs.actif',
                DB::raw('COUNT(DISTINCT tournees.date_tournee) AS jours_travailles'),
                DB::raw('SUM(tournees.colis_prevus) AS colis_prevus'),
                DB::raw('SUM(tournees.colis_livres) AS colis_livres'),
                DB::raw('SUM(tournees.dnr) AS dnr'),
                DB::raw('SUM(tournees.photos_conformes) AS photos_conformes'),
            ])
            ->map(fn ($row) => $this->indicateurs($row));
    }

    /**
     * Totaux de l'équipe par jour de la période (jours sans tournée exclus).
     */
    public function parJour(Period $period): Collection
    {
        return Tournee::query()
            ->surPeriode($period)
            ->groupBy('date_tournee')
            ->orderBy('date_tournee')
            ->toBase()
            ->get([
                'date_tournee',
                DB::raw('COUNT(*) AS nb_tournees'),
                DB::raw('SUM(colis_prevus) AS colis_prevus'),
                DB::raw('SUM(colis_livres) AS colis_livres'),
                DB::raw('SUM(dnr) AS dnr'),
                DB::raw('SUM(photos_conformes) AS photos_conformes'),
            ])
            ->map(function (object $row) {
                $prevus = (int) $row->colis_prevus;
                $livres = (int) $row->colis_livres;
                $photos = (int) $row->photos_conformes;

                return [
                    'date' => substr((string) $row->date_tournee, 0, 10),
                    'nb_tournees' => (int) $row->nb_tournees,
                    'colis_prevus' => $prevus,
                    'colis_livres' => $livres,
                    'photos_conformes' => $photos,
                    'dnr' => (int) $row->dnr,
                    'taux_livraison' => $this->taux($livres, $prevus),
                    'taux_photos' => $this->taux($photos, $livres),
                ];
            });
    }

    /**
     * Synthèse de l'équipe sur la période, à partir des lignes de parLivreur().
     */
    public function synthese(Collection $parLivreur): array
    {
        $prevus = (int) $parLivreur->sum('colis_prevus');
        $livres = (int) $parLivreur->sum('colis_livres');
        $photos = (int) $parLivreur->sum('photos_conformes');

        return [
            'nb_livreurs' => $parLivreur->count(),
            'nb_sous_objectifs' => $parLivreur->where('sous_objectifs', true)->count(),
            'nb_alertes_dnr' => $parLivreur->filter(fn ($l) => in_array(self::ALERTE_DNR, $l['alertes'], true))->count(),
            'nb_tournees' => (int) $parLivreur->sum('jours_travailles'),
            'colis_prevus' => $prevus,
            'colis_livres' => $livres,
            'photos_conformes' => $photos,
            'dnr' => (int) $parLivreur->sum('dnr'),
            'taux_livraison' => $this->taux($livres, $prevus),
            'taux_photos' => $this->taux($photos, $livres),
        ];
    }

    private function indicateurs(object $row): array
    {
        $prevus = (int) $row->colis_prevus;
        $livres = (int) $row->colis_livres;
        $photos = (int) $row->photos_conformes;
        $dnr = (int) $row->dnr;

        $tauxLivraison = $this->taux($livres, $prevus);
        $tauxPhotos = $this->taux($photos, $livres);

        $alertes = array_values(array_filter([
            $tauxLivraison !== null && $tauxLivraison < $this->objectifs['taux_livraison_min'] ? self::ALERTE_TAUX_LIVRAISON : null,
            $tauxPhotos !== null && $tauxPhotos < $this->objectifs['taux_photos_min'] ? self::ALERTE_TAUX_PHOTOS : null,
            $dnr >= $this->objectifs['dnr_seuil'] ? self::ALERTE_DNR : null,
        ]));

        return [
            'livreur_id' => (int) $row->livreur_id,
            'nom' => $row->nom,
            'actif' => (bool) $row->actif,
            'jours_travailles' => (int) $row->jours_travailles,
            'colis_prevus' => $prevus,
            'colis_livres' => $livres,
            'photos_conformes' => $photos,
            'dnr' => $dnr,
            'taux_livraison' => $tauxLivraison,
            'taux_photos' => $tauxPhotos,
            'alertes' => $alertes,
            'sous_objectifs' => $alertes !== [],
        ];
    }

    /** Pourcentage (0–100) ou null si le dénominateur est nul. */
    private function taux(int $numerateur, int $denominateur): ?float
    {
        return $denominateur > 0 ? $numerateur * 100 / $denominateur : null;
    }
}
