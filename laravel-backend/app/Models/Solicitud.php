<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Solicitud extends Model
{
    protected $fillable = [
        'nombre',
        'correo',
        'servicio',
        'presupuesto',
        'descripcion',
        'estado',
    ];
}
