<?php

namespace App\Http\Requests;

use App\Models\Livreur;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

/** Validation de la création et de la modification d'un livreur. */
class LivreurRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nom' => ['required', 'string', 'max:255'],
            'date_entree' => ['required', 'date_format:Y-m-d', 'before_or_equal:today'],
            'actif' => ['required', 'boolean'],
        ];
    }

    /** La date d'entrée ne peut pas être postérieure à la première tournée du livreur. */
    public function after(): array
    {
        return [
            function (Validator $validator) {
                /** @var Livreur|null $livreur */
                $livreur = $this->route('livreur');
                if (! $livreur || $validator->errors()->has('date_entree')) {
                    return;
                }

                $premiere = $livreur->tournees()->min('date_tournee');
                if ($premiere && $this->input('date_entree') > substr($premiere, 0, 10)) {
                    $date = CarbonImmutable::parse($premiere)->format('d/m/Y');
                    $validator->errors()->add('date_entree', "Ce livreur a une tournée le {$date}: la date d'entrée doit être antérieure ou égale.");
                }
            },
        ];
    }

    public function attributes(): array
    {
        return ['nom' => 'nom', 'date_entree' => "date d'entrée", 'actif' => 'statut'];
    }

    public function messages(): array
    {
        return [
            'required' => 'Le champ :attribute est obligatoire.',
            'max' => 'Le champ :attribute ne doit pas dépasser :max caractères.',
            'boolean' => 'Le champ :attribute est invalide.',
            'date_entree.date_format' => 'La date est invalide.',
            'date_entree.before_or_equal' => "La date d'entrée ne peut pas être dans le futur.",
        ];
    }
}
