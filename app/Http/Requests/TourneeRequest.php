<?php

namespace App\Http\Requests;

use App\Models\Livreur;
use App\Models\Tournee;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

/** Validation de la saisie (création) et de la modification d'une tournée. */
class TourneeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /** Tournée en cours de modification (null en création). */
    private function tournee(): ?Tournee
    {
        return $this->route('tournee');
    }

    public function rules(): array
    {
        return [
            'livreur_id' => ['required', 'integer', Rule::exists('livreurs', 'id')],
            'date_tournee' => [
                'required',
                'date_format:Y-m-d',
                'before_or_equal:today',
                // Une seule tournée par livreur et par jour.
                Rule::unique('tournees')
                    ->where('livreur_id', $this->integer('livreur_id'))
                    ->ignore($this->tournee()?->id),
            ],
            'colis_prevus' => ['required', 'integer', 'min:1'],
            'colis_livres' => ['required', 'integer', 'min:0', 'lte:colis_prevus'],
            'dnr' => ['required', 'integer', 'min:0', 'lte:colis_livres'],
            'photos_conformes' => ['required', 'integer', 'min:0', 'lte:colis_livres'],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator) {
                if ($validator->errors()->hasAny(['livreur_id', 'date_tournee'])) {
                    return;
                }

                $livreur = Livreur::find($this->integer('livreur_id'));

                // Un livreur inactif ne reçoit plus de nouvelle tournée ; ses tournées
                // existantes restent modifiables tant qu'on ne change pas de livreur.
                $changeDeLivreur = (int) $this->tournee()?->livreur_id !== $livreur->id;
                if (! $livreur->actif && $changeDeLivreur) {
                    $validator->errors()->add('livreur_id', 'Ce livreur est inactif.');

                    return;
                }

                if ($this->input('date_tournee') < $livreur->date_entree->toDateString()) {
                    $validator->errors()->add(
                        'date_tournee',
                        "La date doit être postérieure ou égale à l'entrée du livreur ({$livreur->date_entree->format('d/m/Y')}).",
                    );
                }
            },
        ];
    }

    public function attributes(): array
    {
        return [
            'livreur_id' => 'livreur',
            'date_tournee' => 'date',
            'colis_prevus' => 'colis prévus',
            'colis_livres' => 'colis livrés',
            'dnr' => 'DNR',
            'photos_conformes' => 'photos conformes',
        ];
    }

    public function messages(): array
    {
        return [
            'required' => 'Le champ :attribute est obligatoire.',
            'integer' => 'Le champ :attribute doit être un nombre entier.',
            'min' => 'Le champ :attribute doit être au moins :min.',
            'livreur_id.exists' => 'Ce livreur est introuvable.',
            'date_tournee.date_format' => 'La date est invalide.',
            'date_tournee.before_or_equal' => 'La date ne peut pas être dans le futur.',
            'date_tournee.unique' => 'Une tournée est déjà enregistrée pour ce livreur à cette date.',
            'colis_livres.lte' => 'Les colis livrés ne peuvent pas dépasser les colis prévus.',
            'dnr.lte' => 'Les DNR ne peuvent pas dépasser les colis livrés.',
            'photos_conformes.lte' => 'Les photos conformes ne peuvent pas dépasser les colis livrés.',
        ];
    }
}
