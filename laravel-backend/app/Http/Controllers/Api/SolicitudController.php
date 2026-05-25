<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Solicitud;
use Illuminate\Http\Request;

class SolicitudController extends Controller
{
    public function index()
    {
        return Solicitud::orderBy('created_at', 'desc')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nombre' => 'required|string|max:255',
            'correo' => 'required|email|max:255',
            'servicio' => 'required|string|max:255',
            'presupuesto' => 'nullable|numeric',
            'descripcion' => 'required|string',
        ]);

        $solicitud = Solicitud::create($data);

        return response()->json($solicitud, 201);
    }

    public function show($id)
    {
        return Solicitud::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $solicitud = Solicitud::findOrFail($id);

        $data = $request->validate([
            'nombre' => 'sometimes|string|max:255',
            'correo' => 'sometimes|email|max:255',
            'servicio' => 'sometimes|string|max:255',
            'presupuesto' => 'sometimes|nullable|numeric',
            'descripcion' => 'sometimes|string',
            'estado' => 'sometimes|in:pendiente,en revisión,aceptado,finalizado',
        ]);

        $solicitud->update($data);

        return response()->json($solicitud);
    }

    public function destroy($id)
    {
        $solicitud = Solicitud::findOrFail($id);
        $solicitud->delete();

        return response()->json(['success' => true]);
    }
}
