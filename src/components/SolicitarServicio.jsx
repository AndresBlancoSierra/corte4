import { useState } from "react";
import {
  crearSolicitud,
  loginAdmin,
  obtenerSolicitudes,
  actualizarSolicitud,
  eliminarSolicitud,
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
} from "../services/solicitudesApi";

export default function SolicitarServicio() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    servicio: "",
    descripcion: "",
    presupuesto: "",
  });

  const [enviado, setEnviado] = useState(false);

  const [clicksAdmin, setClicksAdmin] = useState(0);
  const [mostrarLogin, setMostrarLogin] = useState(false);

  const [adminData, setAdminData] = useState({
    correo: "",
    password: "",
  });

  const [adminAutenticado, setAdminAutenticado] = useState(false);
  const [adminToken, setAdminToken] = useState("");
  const [errorLogin, setErrorLogin] = useState(false);

  const [solicitudes, setSolicitudes] = useState([]);
  const [seccionAdmin, setSeccionAdmin] = useState("solicitudes");

  const [usuarios, setUsuarios] = useState([]);
  const [nuevoUsuario, setNuevoUsuario] = useState({ name: "", email: "", password: "" });
  const [editandoUsuario, setEditandoUsuario] = useState(null);
  const [errorUsuario, setErrorUsuario] = useState("");

  const activarAdmin = () => {
    const nuevosClicks = clicksAdmin + 1;
    setClicksAdmin(nuevosClicks);
    if (nuevosClicks >= 7) {
      setMostrarLogin(true);
      setClicksAdmin(0);
    }
  };

  async function manejarSubmit(e) {
    e.preventDefault();
    await crearSolicitud(formulario);
    setEnviado(true);
    setFormulario({
      nombre: "",
      correo: "",
      servicio: "",
      descripcion: "",
      presupuesto: "",
    });
  }

  async function manejarLoginAdmin(e) {
    e.preventDefault();
    const response = await loginAdmin(adminData);
    if (response.success) {
      localStorage.setItem("admin_token", response.token);
      setAdminToken(response.token);
      const data = await obtenerSolicitudes();
      setSolicitudes(data);
      setAdminAutenticado(true);
      setErrorLogin(false);
    } else {
      setErrorLogin(true);
    }
  }

  async function cambiarEstado(id, estadoNuevo) {
    await actualizarSolicitud(id, { estado: estadoNuevo });
    const nuevasSolicitudes = solicitudes.map((s) =>
      s.id === id ? { ...s, estado: estadoNuevo } : s
    );
    setSolicitudes(nuevasSolicitudes);
  }

  async function eliminar(id) {
    await eliminarSolicitud(id);
    setSolicitudes(solicitudes.filter((s) => s.id !== id));
  }

  async function cargarUsuarios() {
    const data = await obtenerUsuarios();
    setUsuarios(data);
  }

  async function crearNuevoUsuario(e) {
    e.preventDefault();
    setErrorUsuario("");
    try {
      await crearUsuario(nuevoUsuario);
      setNuevoUsuario({ name: "", email: "", password: "" });
      await cargarUsuarios();
    } catch (err) {
      setErrorUsuario("Error al crear usuario: " + err.message);
    }
  }

  async function guardarEdicionUsuario(id) {
    setErrorUsuario("");
    try {
      const data = {};
      if (editandoUsuario.name) data.name = editandoUsuario.name;
      if (editandoUsuario.email) data.email = editandoUsuario.email;
      if (editandoUsuario.password) data.password = editandoUsuario.password;
      await actualizarUsuario(id, data);
      setEditandoUsuario(null);
      await cargarUsuarios();
    } catch (err) {
      setErrorUsuario("Error al editar usuario: " + err.message);
    }
  }

  async function eliminarUsuarioHandler(id) {
    setErrorUsuario("");
    try {
      await eliminarUsuario(id);
      await cargarUsuarios();
    } catch (err) {
      setErrorUsuario("Error al eliminar usuario: " + err.message);
    }
  }

  async function cambiarSeccion(seccion) {
    setSeccionAdmin(seccion);
    if (seccion === "usuarios") {
      setErrorUsuario("");
      try {
        await cargarUsuarios();
      } catch (err) {
        setErrorUsuario("Error al cargar usuarios: " + err.message);
      }
    }
  }

  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-32">
      <div className="w-full max-w-4xl">
        <div className="flex items-center gap-4 mb-4">
          <h2 className="text-6xl font-bold">Solicitar Servicio</h2>
          <button
            onClick={activarAdmin}
            className="opacity-20 hover:opacity-100 transition text-2xl"
          >
            ✦
          </button>
        </div>

        <p className="text-zinc-400 mb-12 text-lg">
          Cuéntame sobre tu proyecto creativo.
        </p>

        <form onSubmit={manejarSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Nombre"
            value={formulario.nombre}
            onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })}
            className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 outline-none focus:border-white"
            required
          />
          <input
            type="email"
            placeholder="Correo"
            value={formulario.correo}
            onChange={(e) => setFormulario({ ...formulario, correo: e.target.value })}
            className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 outline-none focus:border-white"
            required
          />
          <select
            value={formulario.servicio}
            onChange={(e) => setFormulario({ ...formulario, servicio: e.target.value })}
            className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 outline-none focus:border-white"
            required
          >
            <option value="">Selecciona un servicio</option>
            <option value="Ilustración">Ilustración</option>
            <option value="Animación 2D">Animación 2D</option>
            <option value="Modelado 3D">Modelado 3D</option>
            <option value="Render 3D">Render 3D</option>
            <option value="Motion Graphics">Motion Graphics</option>
          </select>
          <input
            type="number"
            placeholder="Presupuesto estimado"
            value={formulario.presupuesto}
            onChange={(e) => setFormulario({ ...formulario, presupuesto: e.target.value })}
            className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 outline-none focus:border-white"
          />
          <textarea
            placeholder="Describe tu proyecto..."
            value={formulario.descripcion}
            onChange={(e) => setFormulario({ ...formulario, descripcion: e.target.value })}
            className="md:col-span-2 bg-zinc-900 border border-zinc-700 rounded-2xl p-5 min-h-[200px] outline-none focus:border-white"
            required
          />
          <button className="md:col-span-2 bg-white text-black rounded-2xl py-5 text-xl font-bold hover:scale-[1.02] transition-all">
            Enviar Solicitud
          </button>
        </form>

        {enviado && (
          <p className="mt-8 text-green-400 text-lg">Solicitud enviada correctamente ✨</p>
        )}

        {mostrarLogin && (
          <div className="mt-10 border border-zinc-700 rounded-2xl p-8 bg-zinc-900">
            {!adminAutenticado ? (
              <>
                <h3 className="text-3xl font-bold mb-6">Admin Login</h3>
                <form onSubmit={manejarLoginAdmin} className="flex flex-col gap-4">
                  <input
                    type="email"
                    placeholder="Correo admin"
                    value={adminData.correo}
                    onChange={(e) => setAdminData({ ...adminData, correo: e.target.value })}
                    className="bg-black border border-zinc-700 rounded-xl p-4"
                  />
                  <input
                    type="password"
                    placeholder="Contraseña"
                    value={adminData.password}
                    onChange={(e) => setAdminData({ ...adminData, password: e.target.value })}
                    className="bg-black border border-zinc-700 rounded-xl p-4"
                  />
                  <button className="bg-white text-black rounded-xl py-4 font-bold">
                    Ingresar
                  </button>
                </form>
                {errorLogin && (
                  <p className="text-red-400 mt-4">Credenciales incorrectas</p>
                )}
              </>
            ) : (
              <>
                <div className="flex gap-4 mb-8">
                  <button
                    onClick={() => cambiarSeccion("solicitudes")}
                    className={`px-4 py-2 rounded-xl font-bold transition ${
                      seccionAdmin === "solicitudes" ? "bg-white text-black" : "bg-zinc-800 text-zinc-400"
                    }`}
                  >
                    Solicitudes
                  </button>
                  <button
                    onClick={() => cambiarSeccion("usuarios")}
                    className={`px-4 py-2 rounded-xl font-bold transition ${
                      seccionAdmin === "usuarios" ? "bg-white text-black" : "bg-zinc-800 text-zinc-400"
                    }`}
                  >
                    Usuarios
                  </button>
                </div>

                {seccionAdmin === "solicitudes" && (
                  <>
                    <h3 className="text-3xl font-bold mb-8">Panel Admin</h3>
                    <div className="flex flex-col gap-4">
                      {solicitudes.map((solicitud) => (
                        <div key={solicitud.id} className="border border-zinc-700 rounded-xl p-5">
                          <h4 className="text-2xl font-bold">{solicitud.nombre}</h4>
                          <p className="text-zinc-400">{solicitud.correo}</p>
                          <p className="mt-2"><strong>Servicio:</strong> {solicitud.servicio}</p>
                          <p><strong>Presupuesto:</strong> ${solicitud.presupuesto}</p>
                          <p className="mt-4 text-zinc-300">{solicitud.descripcion}</p>
                          <div className="mt-4">
                            <select
                              value={solicitud.estado}
                              onChange={(e) => cambiarEstado(solicitud.id, e.target.value)}
                              className="bg-black border border-zinc-700 rounded-lg p-3"
                            >
                              <option value="pendiente">pendiente</option>
                              <option value="en revisión">en revisión</option>
                              <option value="aceptado">aceptado</option>
                              <option value="finalizado">finalizado</option>
                            </select>
                            <button
                              onClick={() => eliminar(solicitud.id)}
                              className="mt-4 bg-red-500 hover:bg-red-600 transition px-4 py-3 rounded-lg font-bold block"
                            >
                              Eliminar
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                    {seccionAdmin === "usuarios" && (
                      <>
                        {errorUsuario && (
                          <p className="text-red-400 mb-4">{errorUsuario}</p>
                        )}
                    <h3 className="text-3xl font-bold mb-8">Gestión de Usuarios</h3>

                    <div className="mb-8 p-5 border border-zinc-700 rounded-xl">
                      <h4 className="text-xl font-bold mb-4">Crear Usuario</h4>
                      <form onSubmit={crearNuevoUsuario} className="flex flex-col gap-3">
                        <input
                          type="text"
                          placeholder="Nombre"
                          value={nuevoUsuario.name}
                          onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, name: e.target.value })}
                          className="bg-black border border-zinc-700 rounded-xl p-3"
                          required
                        />
                        <input
                          type="email"
                          placeholder="Email"
                          value={nuevoUsuario.email}
                          onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, email: e.target.value })}
                          className="bg-black border border-zinc-700 rounded-xl p-3"
                          required
                        />
                        <input
                          type="password"
                          placeholder="Contraseña"
                          value={nuevoUsuario.password}
                          onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, password: e.target.value })}
                          className="bg-black border border-zinc-700 rounded-xl p-3"
                          required
                        />
                        <button className="bg-green-500 text-white rounded-xl py-3 font-bold hover:bg-green-600 transition">
                          Crear Usuario
                        </button>
                      </form>
                    </div>

                    <div className="flex flex-col gap-4">
                      {usuarios.map((usuario) => (
                        <div key={usuario.id} className="border border-zinc-700 rounded-xl p-5">
                          {editandoUsuario && editandoUsuario.id === usuario.id ? (
                            <div className="flex flex-col gap-3">
                              <input
                                type="text"
                                placeholder="Nombre"
                                value={editandoUsuario.name}
                                onChange={(e) => setEditandoUsuario({ ...editandoUsuario, name: e.target.value })}
                                className="bg-black border border-zinc-700 rounded-xl p-3"
                              />
                              <input
                                type="email"
                                placeholder="Email"
                                value={editandoUsuario.email}
                                onChange={(e) => setEditandoUsuario({ ...editandoUsuario, email: e.target.value })}
                                className="bg-black border border-zinc-700 rounded-xl p-3"
                              />
                              <input
                                type="password"
                                placeholder="Nueva contraseña (dejar vacío para no cambiar)"
                                value={editandoUsuario.password || ""}
                                onChange={(e) => setEditandoUsuario({ ...editandoUsuario, password: e.target.value })}
                                className="bg-black border border-zinc-700 rounded-xl p-3"
                              />
                              <div className="flex gap-3">
                                <button
                                  onClick={() => guardarEdicionUsuario(usuario.id)}
                                  className="bg-blue-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-600 transition"
                                >
                                  Guardar
                                </button>
                                <button
                                  onClick={() => setEditandoUsuario(null)}
                                  className="bg-zinc-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-zinc-700 transition"
                                >
                                  Cancelar
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-bold">{usuario.name}</p>
                                <p className="text-zinc-400">{usuario.email}</p>
                              </div>
                              <div className="flex gap-3">
                                <button
                                  onClick={() => setEditandoUsuario(usuario)}
                                  className="bg-blue-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-600 transition"
                                >
                                  Editar
                                </button>
                                <button
                                  onClick={() => eliminarUsuarioHandler(usuario.id)}
                                  className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-600 transition"
                                >
                                  Eliminar
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                <p className="mt-8 text-xs text-zinc-600 break-all select-all">
                  Token: {adminToken}
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
