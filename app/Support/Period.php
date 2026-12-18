<?php

namespace App\Support;

use Carbon\CarbonImmutable;
use Illuminate\Http\Request;
use Throwable;

/**
 * Période de dates (bornes incluses) utilisée pour filtrer les tournées.
 * Par défaut: du 1er du mois en cours à aujourd'hui.
 */
final class Period
{
    public const PARAM_DEBUT = 'date_debut';

    public const PARAM_FIN = 'date_fin';

    public function __construct(
        public readonly CarbonImmutable $debut,
        public readonly CarbonImmutable $fin,
    ) {}

    public static function parDefaut(): self
    {
        $today = CarbonImmutable::today();

        return new self($today->startOfMonth(), $today);
    }

    /**
     * Construit la période depuis la query string. Une date absente ou invalide
     * retombe sur la valeur par défaut ; des bornes inversées sont remises dans l'ordre.
     */
    public static function fromRequest(Request $request): self
    {
        $defaut = self::parDefaut();

        $debut = self::parse($request->query(self::PARAM_DEBUT)) ?? $defaut->debut;
        $fin = self::parse($request->query(self::PARAM_FIN)) ?? $defaut->fin;

        return $debut->greaterThan($fin) ? new self($fin, $debut) : new self($debut, $fin);
    }

    public function toArray(): array
    {
        return [
            self::PARAM_DEBUT => $this->debut->toDateString(),
            self::PARAM_FIN => $this->fin->toDateString(),
        ];
    }

    private static function parse(mixed $value): ?CarbonImmutable
    {
        if (! is_string($value) || $value === '') {
            return null;
        }

        try {
            $date = CarbonImmutable::createFromFormat('!Y-m-d', $value);

            return $date && $date->format('Y-m-d') === $value ? $date : null;
        } catch (Throwable) {
            return null;
        }
    }
}
