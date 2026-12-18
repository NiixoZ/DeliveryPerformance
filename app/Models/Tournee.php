<?php

namespace App\Models;

use App\Support\Period;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Tournee extends Model
{
    use HasFactory;

    protected $table = 'tournees';

    public $timestamps = false;

    protected $fillable = [
        'livreur_id',
        'date_tournee',
        'colis_prevus',
        'colis_livres',
        'dnr',
        'photos_conformes',
    ];

    protected function casts(): array
    {
        return [
            'date_tournee' => 'date:Y-m-d',
            'colis_prevus' => 'integer',
            'colis_livres' => 'integer',
            'dnr' => 'integer',
            'photos_conformes' => 'integer',
        ];
    }

    public function livreur(): BelongsTo
    {
        return $this->belongsTo(Livreur::class);
    }

    public function scopeSurPeriode(Builder $query, Period $period): void
    {
        $query->whereBetween('date_tournee', [$period->debut->toDateString(), $period->fin->toDateString()]);
    }

    public function scopeDuLivreur(Builder $query, ?int $livreurId): void
    {
        $query->when($livreurId, fn (Builder $q) => $q->where('livreur_id', $livreurId));
    }
}
