<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Livreur extends Model
{
    use HasFactory;

    protected $table = 'livreurs';

    public $timestamps = false;

    protected $fillable = ['nom', 'date_entree', 'actif'];

    protected function casts(): array
    {
        return [
            'date_entree' => 'date:Y-m-d',
            'actif' => 'boolean',
        ];
    }

    public function tournees(): HasMany
    {
        return $this->hasMany(Tournee::class);
    }

    public function scopeActifs(Builder $query): void
    {
        $query->where('actif', true);
    }
}
