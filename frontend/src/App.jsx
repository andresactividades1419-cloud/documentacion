import React, { useState } from 'react';
import { 
  Users, 
  ClipboardList, 
  Package, 
  LayoutDashboard, 
  LogOut, 
  Search, 
  Plus, 
  CheckCircle, 
  AlertTriangle, 
  History, 
  Edit2, 
  Trash2,
  Lock,
  User,
  AlertCircle,
  FileText,
  TrendingUp,
  Boxes,
  ArrowRightLeft
} from 'lucide-react';

function App() {
  // --- ESTADO DEL USUARIO ---
  const [user, setUser] = useState(null); // null o { correo: '...', rol: '...' }
  const [loginEmail, setLoginEmail] = useState('luis.admin@casetech.com');
  const [loginPassword, setLoginPassword] = useState('admin123');
  const [loginError, setLoginError] = useState('');

  // --- ESTADO DE LA APLICACIÓN (Vistas) ---
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'proveedores', 'pedidos', 'inventario'

  // --- DATOS SIMULADOS (Base de Datos Local) ---
  const [proveedores, setProveedores] = useState([
    { id: 1, nit: '890123456-1', razon_social: 'Maderas del Caribe S.A.S.', nombre_contacto: 'Carlos Mendoza', telefono: '3157778899', correo: 'contacto@maderascaribe.com', direccion: 'Zona Industrial Bodega 14', estado: 'ACTIVO' },
    { id: 2, nit: '900987654-2', razon_social: 'Suministros Textiles Bogotá', nombre_contacto: 'Elena Gómez', telefono: '3004445566', correo: 'ventas@sumitextiles.com', direccion: 'Calle 45 # 22-10', estado: 'ACTIVO' },
    { id: 3, nit: '900.111.222-5', razon_social: 'Plásticos del Caribe', nombre_contacto: 'Carlos Restrepo', telefono: '3201112222', correo: 'carlos.restrepo@empaquescaribe.com', direccion: 'Avenida El Libertador #40-50', estado: 'INACTIVO' },
    { id: 4, nit: '900.888.777-6', razon_social: 'Maderas Casetech S.A. Renovada', nombre_contacto: 'Andrés Felipe Restrepo', telefono: '3129990000', correo: 'ventas@maderascasetech.com', direccion: 'Zona Industrial Lote 15', estado: 'INACTIVO' }
  ]);

  const [materiales, setMateriales] = useState([
    { id: 1, nombre_material: 'Madera', categoria: 'Estructuras', unidad_medida: 'm lineales', cantidad_disponible: 500.00, stock_minimo: 48.00, ultima_actualizacion: '2026-06-18 15:00:00' },
    { id: 2, nombre_material: 'Lona', categoria: 'Cubiertas', unidad_medida: 'm²', cantidad_disponible: 12.00, stock_minimo: 20.00, ultima_actualizacion: '2026-06-18 15:00:00' }, // Stock Bajo inicial para mockup
    { id: 3, nombre_material: 'Icopor', categoria: 'Aislantes', unidad_medida: 'm²', cantidad_disponible: 150.00, stock_minimo: 15.00, ultima_actualizacion: '2026-06-18 15:00:00' },
    { id: 4, nombre_material: 'Bloque', categoria: 'Estructuras', unidad_medida: 'unidades', cantidad_disponible: 50.00, stock_minimo: 5.00, ultima_actualizacion: '2026-06-18 15:00:00' },
    { id: 5, nombre_material: 'Lona Negra', categoria: 'Cubiertas', unidad_medida: 'm²', cantidad_disponible: 300.00, stock_minimo: 30.00, ultima_actualizacion: '2026-06-18 15:00:00' },
    { id: 6, nombre_material: 'Guadua', categoria: 'Estructuras', unidad_medida: 'm lineales', cantidad_disponible: 400.00, stock_minimo: 40.00, ultima_actualizacion: '2026-06-18 15:00:00' },
    { id: 7, nombre_material: 'Grapas', categoria: 'Fijaciones', unidad_medida: 'unidades', cantidad_disponible: 5000.00, stock_minimo: 1000.00, ultima_actualizacion: '2026-06-18 15:00:00' },
    { id: 8, nombre_material: 'Puntillas', categoria: 'Fijaciones', unidad_medida: 'unidades', cantidad_disponible: 3000.00, stock_minimo: 500.00, ultima_actualizacion: '2026-06-18 15:00:00' }
  ]);

  const [pedidos, setPedidos] = useState([
    { id: 1, numero_pedido: 'PED-001', proveedor_id: 1, proveedor_nombre: 'Maderas del Caribe S.A.S.', proveedor_nit: '890123456-1', tipo_caseton: 'Caseton de Lona', cantidad_casetones: 5, estado_actual: 'Entregado', observaciones: 'Pedido de prueba inicial de lona.', fecha_creacion: '2026-06-15 10:00' },
    { id: 2, numero_pedido: 'PED-002', proveedor_id: 2, proveedor_nombre: 'Suministros Textiles Bogotá', proveedor_nit: '900987654-2', tipo_caseton: 'Caseton de Icopor', cantidad_casetones: 10, estado_actual: 'En producción', observaciones: 'Requiere entrega urgente.', fecha_creacion: '2026-06-17 14:30' },
    { id: 3, numero_pedido: 'PED-003', proveedor_id: 1, proveedor_nombre: 'Maderas del Caribe S.A.S.', proveedor_nit: '890123456-1', tipo_caseton: 'Caseton de Guadua', cantidad_casetones: 8, estado_actual: 'Pendiente', observaciones: 'Estructuras de guadua reforzadas.', fecha_creacion: '2026-06-18 09:15' }
  ]);

  const [ajustesInventario, setAjustesInventario] = useState([
    { id: 1, material_id: 1, nombre_material: 'Madera', cantidad_anterior: 450.00, cantidad_nueva: 500.00, tipo_ajuste: 'AJUSTE FISICO', observaciones: 'Inventario físico de control mensual.', fecha_ajuste: '2026-06-18 12:00' }
  ]);

  // --- FILTROS DE BÚSQUEDA ---
  const [searchProveedor, setSearchProveedor] = useState('');
  const [searchPedido, setSearchPedido] = useState('');
  const [searchMaterial, setSearchMaterial] = useState('');

  // --- MODALS DE INTERFAZ ---
  const [showProveedorModal, setShowProveedorModal] = useState(false);
  const [proveedorEditMode, setProveedorEditMode] = useState(false);
  const [selectedProveedorId, setSelectedProveedorId] = useState(null);
  const [proveedorForm, setProveedorForm] = useState({ nit: '', razon_social: '', nombre_contacto: '', telefono: '', correo: '', direccion: '' });

  const [showPedidoModal, setShowPedidoModal] = useState(false);
  const [pedidoForm, setPedidoForm] = useState({ numero_pedido: '', proveedor_id: '', tipo_caseton: 'Caseton de Lona', cantidad: 1, observaciones: '' });
  const [pedidoError, setPedidoError] = useState('');

  const [showAjusteModal, setShowAjusteModal] = useState(false);
  const [ajusteForm, setAjusteForm] = useState({ material_id: '', nueva_cantidad: '', observaciones: '' });
  const [ajusteError, setAjusteError] = useState('');

  const [showChangeStateModal, setShowChangeStateModal] = useState(false);
  const [selectedPedidoForState, setSelectedPedidoForState] = useState(null);
  const [stateChangeError, setStateChangeError] = useState('');

  // --- RECETAS DE MATERIALES ---
  const RECETAS = {
    'Caseton de Lona': [
      { nombre: 'Madera', cantidadPorUnidad: 24.0 },
      { nombre: 'Lona', cantidadPorUnidad: 6.9 }
    ],
    'Caseton de Icopor': [
      { nombre: 'Icopor', cantidadPorUnidad: 6.0 },
      { nombre: 'Bloque', cantidadPorUnidad: 1.0 },
      { nombre: 'Lona Negra', cantidadPorUnidad: 7.0 }
    ],
    'Caseton de Guadua': [
      { nombre: 'Madera', cantidadPorUnidad: 24.0 },
      { nombre: 'Guadua', cantidadPorUnidad: 20.0 }
    ]
  };

  // --- FUNCIONES MÓDULO 0: LOGIN & LOGOUT ---
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginEmail === 'luis.admin@casetech.com' && loginPassword === 'admin123') {
      setUser({ correo: loginEmail, rol: 'ADMINISTRADOR' });
      setLoginError('');
    } else {
      setLoginError('Credenciales incorrectas');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
  };

  // --- FUNCIONES MÓDULO 1: PROVEEDORES ---
  const handleOpenProveedorCreate = () => {
    setProveedorEditMode(false);
    setProveedorForm({ nit: '', razon_social: '', nombre_contacto: '', telefono: '', correo: '', direccion: '' });
    setShowProveedorModal(true);
  };

  const handleOpenProveedorEdit = (prov) => {
    setProveedorEditMode(true);
    setSelectedProveedorId(prov.id);
    setProveedorForm({ nit: prov.nit, razon_social: prov.razon_social, nombre_contacto: prov.nombre_contacto, telefono: prov.telefono, correo: prov.correo, direccion: prov.direccion });
    setShowProveedorModal(true);
  };

  const handleSaveProveedor = (e) => {
    e.preventDefault();
    if (proveedorEditMode) {
      // Modificar
      setProveedores(proveedores.map(p => p.id === selectedProveedorId ? { ...p, ...proveedorForm } : p));
    } else {
      // Registrar
      if (proveedores.some(p => p.nit === proveedorForm.nit)) {
        alert('Error: El NIT ingresado ya está registrado.');
        return;
      }
      setProveedores([...proveedores, {
        id: proveedores.length + 1,
        ...proveedorForm,
        estado: 'ACTIVO'
      }]);
    }
    setShowProveedorModal(false);
  };

  const handleToggleProveedorEstado = (id) => {
    setProveedores(proveedores.map(p => 
      p.id === id ? { ...p, estado: p.estado === 'ACTIVO' ? 'INACTIVO' : 'ACTIVO' } : p
    ));
  };

  // --- FUNCIONES MÓDULO 2: PEDIDOS ---
  const handleOpenPedidoCreate = () => {
    const nextNum = 'PED-' + String(pedidos.length + 1).padStart(3, '0');
    const firstActiveProv = proveedores.find(p => p.estado === 'ACTIVO');
    setPedidoForm({
      numero_pedido: nextNum,
      proveedor_id: firstActiveProv ? String(firstActiveProv.id) : '',
      tipo_caseton: 'Caseton de Lona',
      cantidad: 1,
      observaciones: ''
    });
    setPedidoError('');
    setShowPedidoModal(true);
  };

  const handleSavePedido = (e) => {
    e.preventDefault();
    if (!pedidoForm.proveedor_id) {
      setPedidoError('Debe asociar un proveedor activo.');
      return;
    }
    if (pedidos.some(p => p.numero_pedido === pedidoForm.numero_pedido)) {
      setPedidoError('El número de pedido ya existe.');
      return;
    }

    const prov = proveedores.find(p => p.id === parseInt(pedidoForm.proveedor_id));
    
    const nuevoPedido = {
      id: pedidos.length + 1,
      numero_pedido: pedidoForm.numero_pedido,
      proveedor_id: prov.id,
      proveedor_nombre: prov.razon_social,
      proveedor_nit: prov.nit,
      tipo_caseton: pedidoForm.tipo_caseton,
      cantidad_casetones: parseInt(pedidoForm.cantidad),
      estado_actual: 'Pendiente',
      observaciones: pedidoForm.observaciones,
      fecha_creacion: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    setPedidos([...pedidos, nuevoPedido]);
    setShowPedidoModal(false);
  };

  const handleOpenChangeState = (pedido) => {
    setSelectedPedidoForState(pedido);
    setStateChangeError('');
    setShowChangeStateModal(true);
  };

  const handleApplyStateChange = (nuevoEstado) => {
    if (!selectedPedidoForState) return;

    const reqs = RECETAS[selectedPedidoForState.tipo_caseton];
    const qty = selectedPedidoForState.cantidad_casetones;

    // Si cambia a 'En producción', validar stock
    if (nuevoEstado === 'En producción' && selectedPedidoForState.estado_actual !== 'En producción') {
      let stockFaltante = [];
      
      reqs.forEach(req => {
        const mat = materiales.find(m => m.nombre_material === req.nombre);
        const totalReq = req.cantidadPorUnidad * qty;
        if (mat.cantidad_disponible < totalReq) {
          stockFaltante.push(`${req.nombre} (Requiere: ${totalReq}, Disponible: ${mat.cantidad_disponible})`);
        }
      });

      if (stockFaltante.length > 0) {
        setStateChangeError(`Stock insuficiente: ${stockFaltante.join(', ')}`);
        return;
      }

      // Descontar inventario
      setMateriales(materiales.map(m => {
        const req = reqs.find(r => r.nombre === m.nombre_material);
        if (req) {
          return {
            ...m,
            cantidad_disponible: parseFloat((m.cantidad_disponible - (req.cantidadPorUnidad * qty)).toFixed(2)),
            ultima_actualizacion: new Date().toISOString().replace('T', ' ').substring(0, 16)
          };
        }
        return m;
      }));
    }

    // Actualizar estado del pedido
    setPedidos(pedidos.map(p => 
      p.id === selectedPedidoForState.id ? { ...p, estado_actual: nuevoEstado } : p
    ));
    setShowChangeStateModal(false);
  };

  // --- FUNCIONES MÓDULO 3: INVENTARIO & AJUSTES ---
  const handleOpenAjuste = () => {
    setAjusteForm({
      material_id: materiales[0] ? String(materiales[0].id) : '',
      nueva_cantidad: '',
      observaciones: ''
    });
    setAjusteError('');
    setShowAjusteModal(true);
  };

  const handleSaveAjuste = (e) => {
    e.preventDefault();
    if (!ajusteForm.nueva_cantidad || isNaN(parseFloat(ajusteForm.nueva_cantidad))) {
      setAjusteError('Ingrese una cantidad válida.');
      return;
    }
    if (!ajusteForm.observaciones.trim()) {
      setAjusteError('Debe ingresar una justificación obligatoria.');
      return;
    }

    const targetMatId = parseInt(ajusteForm.material_id);
    const targetMat = materiales.find(m => m.id === targetMatId);
    const nuevaCantNum = parseFloat(ajusteForm.nueva_cantidad);

    // Guardar auditoría
    const nuevoAjuste = {
      id: ajustesInventario.length + 1,
      material_id: targetMatId,
      nombre_material: targetMat.nombre_material,
      cantidad_anterior: targetMat.cantidad_disponible,
      cantidad_nueva: nuevaCantNum,
      tipo_ajuste: 'AJUSTE FISICO',
      observaciones: ajusteForm.observaciones,
      fecha_ajuste: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    setAjustesInventario([nuevoAjuste, ...ajustesInventario]);

    // Actualizar material
    setMateriales(materiales.map(m => 
      m.id === targetMatId 
        ? { ...m, cantidad_disponible: nuevaCantNum, ultima_actualizacion: nuevoAjuste.fecha_ajuste } 
        : m
    ));

    setShowAjusteModal(false);
  };

  // --- CÁLCULOS DE METRICAS ---
  const activeProvidersCount = proveedores.filter(p => p.estado === 'ACTIVO').length;
  const inactiveProvidersCount = proveedores.filter(p => p.estado === 'INACTIVO').length;
  const inProductionOrdersCount = pedidos.filter(p => p.estado_actual === 'En producción').length;
  const deliveredOrCancelledCount = pedidos.filter(p => p.estado_actual === 'Entregado' || p.estado_actual === 'Cancelado').length;
  const materialsLowStockCount = materiales.filter(m => m.cantidad_disponible <= m.stock_minimo).length;

  // --- VISTA 0: PANTALLA DE LOGIN ---
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center px-4 relative overflow-hidden font-sans">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl"></div>

        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl relative z-10">
          {/* Logo 3D Simulado */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
              {/* CSS 3D Cube representation */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-xl shadow-lg transform rotate-6 border border-cyan-400/30 flex items-center justify-center">
                <Boxes className="text-white w-9 h-9" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-ping"></div>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-wider">CASETECH</h1>
            <p className="text-sm text-slate-400 mt-1">Panel de Administración de Casetones</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Correo Electrónico</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <User className="w-5 h-5" />
                </div>
                <input 
                  type="email" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-3 pl-10 pr-4 text-white placeholder-slate-600 text-sm transition duration-200 outline-none"
                  placeholder="admin@casetech.com" 
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Contraseña</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Lock className="w-5 h-5" />
                </div>
                <input 
                  type="password" 
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-3 pl-10 pr-4 text-white placeholder-slate-600 text-sm transition duration-200 outline-none"
                  placeholder="••••••••" 
                  required
                />
              </div>
            </div>

            {loginError && (
              <div className="flex items-center gap-2 text-red-500 text-sm bg-red-950/30 border border-red-900/40 p-3 rounded-lg">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-3 px-4 rounded-lg shadow-lg shadow-cyan-900/30 transition duration-200 text-sm tracking-wide uppercase active:scale-[0.98]"
            >
              Ingresar al Panel
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-500">
            Fábrica de Casetones CASETECH &copy; 2026
          </div>
        </div>
      </div>
    );
  }

  // --- VISTAS DEL PANEL PRINCIPAL ---
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">
      
      {/* 1. BARRA LATERAL IZQUIERDA (Sidebar) */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between fixed h-full z-20">
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center shadow-md shadow-cyan-500/20">
              <Boxes className="text-white w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-wide">CASETECH</h2>
              <p className="text-[10px] text-slate-500 uppercase font-semibold">Módulos del Sistema</p>
            </div>
          </div>

          {/* Menú de Navegación */}
          <nav className="p-4 space-y-2">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition duration-150 ${activeTab === 'dashboard' ? 'bg-slate-800 text-cyan-400 border-l-2 border-cyan-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard / Reportes</span>
            </button>

            <button 
              onClick={() => setActiveTab('proveedores')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition duration-150 ${activeTab === 'proveedores' ? 'bg-slate-800 text-cyan-400 border-l-2 border-cyan-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
            >
              <Users className="w-5 h-5" />
              <span>Proveedores</span>
            </button>

            <button 
              onClick={() => setActiveTab('pedidos')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition duration-150 ${activeTab === 'pedidos' ? 'bg-slate-800 text-cyan-400 border-l-2 border-cyan-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
            >
              <ClipboardList className="w-5 h-5" />
              <span>Pedidos y Compras</span>
            </button>

            <button 
              onClick={() => setActiveTab('inventario')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition duration-150 ${activeTab === 'inventario' ? 'bg-slate-800 text-cyan-400 border-l-2 border-cyan-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
            >
              <Package className="w-5 h-5" />
              <span>Control de Inventarios</span>
            </button>
          </nav>
        </div>

        {/* User profile & Logout */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
              <User className="text-slate-300 w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Luis Pérez (Admin)</p>
              <p className="text-[10px] text-cyan-500 font-bold uppercase tracking-wider">ADMINISTRADOR</p>
            </div>
          </div>

          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-950/20 hover:bg-red-950/40 border border-red-900/30 hover:border-red-900/60 text-red-400 rounded-lg text-xs font-medium transition duration-200"
          >
            <LogOut className="w-4 h-4" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* CONTENEDOR PRINCIPAL */}
      <div className="flex-1 pl-64 flex flex-col min-h-screen">
        
        {/* BARRA SUPERIOR (Navbar) */}
        <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 h-16 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <ClipboardList className="text-cyan-400 w-5 h-5" />
            <span className="font-bold text-white tracking-wide">CASETECH PANEL</span>
          </div>
          <div className="flex items-center gap-4">
            {materialsLowStockCount > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1 bg-red-950/30 border border-red-900/40 text-red-400 rounded-full text-xs animate-pulse font-medium">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{materialsLowStockCount} Alerta de Stock</span>
              </div>
            )}
            <div className="text-slate-400 text-xs font-medium border-l border-slate-800 pl-4">
              Fecha: <span className="text-white">2026-06-18</span>
            </div>
          </div>
        </header>

        {/* CONTENIDO DE LAS VISTAS */}
        <main className="p-8 flex-1 bg-slate-950">
          
          {/* ==================== VISTA 1: DASHBOARD ==================== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Encabezado */}
              <div>
                <h1 className="text-2xl font-bold text-white">Dashboard General</h1>
                <p className="text-slate-400 text-sm mt-1">Resumen del estado operacional de la fábrica, control de inventario y pedidos.</p>
              </div>

              {/* Tarjetas de Métricas */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">Total Pedidos</span>
                    <h3 className="text-3xl font-extrabold text-white mt-1">{pedidos.length}</h3>
                  </div>
                  <div className="p-3 bg-blue-950 text-blue-400 rounded-lg">
                    <ClipboardList className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">En Producción</span>
                    <h3 className="text-3xl font-extrabold text-white mt-1">{inProductionOrdersCount}</h3>
                  </div>
                  <div className="p-3 bg-cyan-950 text-cyan-400 rounded-lg">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">Proveedores Activos</span>
                    <h3 className="text-3xl font-extrabold text-white mt-1">{activeProvidersCount}</h3>
                  </div>
                  <div className="p-3 bg-emerald-950 text-emerald-400 rounded-lg">
                    <Users className="w-6 h-6" />
                  </div>
                </div>

                <div className={`bg-slate-900 border rounded-xl p-5 shadow-lg flex items-center justify-between transition-all ${materialsLowStockCount > 0 ? 'border-red-900 bg-red-950/10' : 'border-slate-800'}`}>
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">Alertas Stock Bajo</span>
                    <h3 className={`text-3xl font-extrabold mt-1 ${materialsLowStockCount > 0 ? 'text-red-500' : 'text-white'}`}>{materialsLowStockCount}</h3>
                  </div>
                  <div className={`p-3 rounded-lg ${materialsLowStockCount > 0 ? 'bg-red-950 text-red-500' : 'bg-slate-800 text-slate-400'}`}>
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Sección Inferior de Reportes */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Histograma de Estados de Pedidos */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg lg:col-span-2">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-cyan-400" />
                    Proporción de Estados de Pedidos
                  </h3>
                  
                  <div className="h-64 flex flex-col justify-between">
                    {['Pendiente', 'En producción', 'En proceso de entrega', 'Entregado', 'Cancelado'].map(st => {
                      const count = pedidos.filter(p => p.estado_actual === st).length;
                      const percentage = pedidos.length > 0 ? (count / pedidos.length) * 100 : 0;
                      
                      let barColor = 'bg-slate-600';
                      if (st === 'En producción') barColor = 'bg-cyan-500';
                      else if (st === 'Entregado') barColor = 'bg-emerald-500';
                      else if (st === 'Cancelado') barColor = 'bg-red-500';
                      else if (st === 'En proceso de entrega') barColor = 'bg-yellow-500';

                      return (
                        <div key={st} className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-slate-300">{st}</span>
                            <span className="text-slate-400">{count} Pedidos ({Math.round(percentage)}%)</span>
                          </div>
                          <div className="w-full bg-slate-950 rounded-full h-3.5 border border-slate-800/80">
                            <div 
                              className={`h-full rounded-full ${barColor} transition-all duration-500`}
                              style={{ width: `${Math.max(percentage, 5)}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Lista de Alertas Críticas */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    Insumos Críticos / Bajo Stock
                  </h3>
                  
                  {materialsLowStockCount === 0 ? (
                    <div className="h-48 flex flex-col items-center justify-center text-slate-500 text-center">
                      <CheckCircle className="w-10 h-10 text-emerald-500 mb-2" />
                      <p className="text-xs">Todos los materiales están en niveles óptimos de stock.</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-56 overflow-y-auto pr-1">
                      {materiales.filter(m => m.cantidad_disponible <= m.stock_minimo).map(mat => (
                        <div key={mat.id} className="p-3 bg-red-950/20 border border-red-900/30 rounded-lg flex items-center justify-between">
                          <div>
                            <p className="text-xs font-bold text-white">{mat.nombre_material}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">Categoría: {mat.categoria}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-extrabold text-red-400 block">{mat.cantidad_disponible} / {mat.stock_minimo} {mat.unidad_medida}</span>
                            <span className="text-[9px] uppercase px-1.5 py-0.5 bg-red-900/40 text-red-300 rounded font-semibold">Crítico</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* ==================== VISTA 2: PROVEEDORES ==================== */}
          {activeTab === 'proveedores' && (
            <div className="space-y-6">
              {/* Encabezado */}
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-bold text-white">Gestión de Proveedores</h1>
                  <p className="text-slate-400 text-sm mt-1">Administra la base de datos de proveedores y audita sus estados de suministro.</p>
                </div>
                <button 
                  onClick={handleOpenProveedorCreate}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-2 px-4 rounded-lg shadow-lg shadow-cyan-900/30 text-xs tracking-wide uppercase flex items-center gap-1.5 transition active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  <span>Registrar Proveedor</span>
                </button>
              </div>

              {/* Tarjetas de Resumen */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">Total Proveedores</span>
                    <h3 className="text-3xl font-extrabold text-white mt-1">{proveedores.length}</h3>
                  </div>
                  <div className="p-3 bg-slate-800 text-slate-300 rounded-lg border border-slate-700">
                    <Users className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">Proveedores Activos</span>
                    <h3 className="text-3xl font-extrabold text-emerald-400 mt-1">{activeProvidersCount}</h3>
                  </div>
                  <div className="p-3 bg-emerald-950 text-emerald-400 rounded-lg">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">Proveedores Inactivos</span>
                    <h3 className="text-3xl font-extrabold text-slate-500 mt-1">{inactiveProvidersCount}</h3>
                  </div>
                  <div className="p-3 bg-slate-800 text-slate-500 rounded-lg">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Barra de Búsqueda */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Search className="w-5 h-5" />
                  </div>
                  <input 
                    type="text" 
                    value={searchProveedor}
                    onChange={(e) => setSearchProveedor(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-slate-600 text-sm transition outline-none"
                    placeholder="Buscar por NIT, Nombre o Contacto..."
                  />
                </div>
              </div>

              {/* Tabla de Proveedores */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-950 text-slate-400 text-[10px] uppercase font-bold tracking-wider border-b border-slate-800">
                        <th className="py-4 px-6">NIT</th>
                        <th className="py-4 px-6">Razón Social</th>
                        <th className="py-4 px-6">Contacto</th>
                        <th className="py-4 px-6">Teléfono</th>
                        <th className="py-4 px-6">Correo</th>
                        <th className="py-4 px-6">Dirección</th>
                        <th className="py-4 px-6 text-center">Estado</th>
                        <th className="py-4 px-6 text-center">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300 text-xs">
                      {proveedores.filter(p => 
                        p.nit.toLowerCase().includes(searchProveedor.toLowerCase()) ||
                        p.razon_social.toLowerCase().includes(searchProveedor.toLowerCase()) ||
                        p.nombre_contacto.toLowerCase().includes(searchProveedor.toLowerCase())
                      ).map(prov => (
                        <tr key={prov.id} className="hover:bg-slate-850 transition">
                          <td className="py-4 px-6 font-semibold text-cyan-400">{prov.nit}</td>
                          <td className="py-4 px-6 text-white font-medium">{prov.razon_social}</td>
                          <td className="py-4 px-6">{prov.nombre_contacto}</td>
                          <td className="py-4 px-6">{prov.telefono}</td>
                          <td className="py-4 px-6">{prov.correo}</td>
                          <td className="py-4 px-6 max-w-xs truncate">{prov.direccion}</td>
                          <td className="py-4 px-6 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${prov.estado === 'ACTIVO' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/40' : 'bg-red-950 text-red-400 border border-red-900/40'}`}>
                              {prov.estado}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button 
                                onClick={() => handleOpenProveedorEdit(prov)}
                                className="p-1.5 hover:bg-slate-850 text-cyan-400 hover:text-cyan-300 rounded border border-cyan-800/30 transition"
                                title="Editar Proveedor"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button 
                                onClick={() => handleToggleProveedorEstado(prov.id)}
                                className={`p-1.5 rounded border transition ${prov.estado === 'ACTIVO' ? 'hover:bg-red-950/20 text-red-500 border-red-900/30' : 'hover:bg-emerald-950/20 text-emerald-400 border-emerald-800/30'}`}
                                title={prov.estado === 'ACTIVO' ? 'Desactivar Proveedor' : 'Activar Proveedor'}
                              >
                                <AlertCircle className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== VISTA 3: PEDIDOS ==================== */}
          {activeTab === 'pedidos' && (
            <div className="space-y-6">
              {/* Encabezado */}
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-bold text-white">Gestión de Pedidos</h1>
                  <p className="text-slate-400 text-sm mt-1">Registra las órdenes de fabricación y realiza seguimiento a su estado en planta.</p>
                </div>
                <button 
                  onClick={handleOpenPedidoCreate}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-2 px-4 rounded-lg shadow-lg shadow-cyan-900/30 text-xs tracking-wide uppercase flex items-center gap-1.5 transition active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  <span>Registrar Pedido</span>
                </button>
              </div>

              {/* Tarjetas de Resumen */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">Total Pedidos</span>
                    <h3 className="text-3xl font-extrabold text-white mt-1">12</h3> {/* Número de ejemplo solicitado */}
                  </div>
                  <div className="p-3 bg-slate-800 text-slate-300 rounded-lg border border-slate-700">
                    <ClipboardList className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">En Producción</span>
                    <h3 className="text-3xl font-extrabold text-cyan-400 mt-1">5</h3> {/* Número de ejemplo solicitado */}
                  </div>
                  <div className="p-3 bg-cyan-950 text-cyan-400 rounded-lg">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">Entregados / Cancelados</span>
                    <h3 className="text-3xl font-extrabold text-emerald-400 mt-1">7</h3> {/* Número de ejemplo solicitado */}
                  </div>
                  <div className="p-3 bg-emerald-950 text-emerald-400 rounded-lg">
                    <History className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Barra de Búsqueda */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Search className="w-5 h-5" />
                  </div>
                  <input 
                    type="text" 
                    value={searchPedido}
                    onChange={(e) => setSearchPedido(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-slate-600 text-sm transition outline-none"
                    placeholder="Buscar por número de pedido, proveedor o estado..."
                  />
                </div>
              </div>

              {/* Tabla de Pedidos */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-950 text-slate-400 text-[10px] uppercase font-bold tracking-wider border-b border-slate-800">
                        <th className="py-4 px-6">Nro. Pedido</th>
                        <th className="py-4 px-6">NIT</th>
                        <th className="py-4 px-6">Proveedor</th>
                        <th className="py-4 px-6">Tipo de Casetón</th>
                        <th className="py-4 px-6">Cantidad</th>
                        <th className="py-4 px-6">Fecha Creación</th>
                        <th className="py-4 px-6 text-center">Estado</th>
                        <th className="py-4 px-6 text-center">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300 text-xs">
                      {pedidos.filter(p => 
                        p.numero_pedido.toLowerCase().includes(searchPedido.toLowerCase()) ||
                        p.proveedor_nombre.toLowerCase().includes(searchPedido.toLowerCase()) ||
                        p.estado_actual.toLowerCase().includes(searchPedido.toLowerCase())
                      ).map(ped => {
                        let statusColor = 'bg-slate-800 text-slate-400 border border-slate-700';
                        if (ped.estado_actual === 'En producción') statusColor = 'bg-cyan-950 text-cyan-400 border border-cyan-800/30';
                        else if (ped.estado_actual === 'Entregado') statusColor = 'bg-emerald-950 text-emerald-400 border border-emerald-800/30';
                        else if (ped.estado_actual === 'Cancelado') statusColor = 'bg-red-950 text-red-400 border border-red-900/30';
                        else if (ped.estado_actual === 'En proceso de entrega') statusColor = 'bg-yellow-950 text-yellow-500 border border-yellow-800/30';

                        return (
                          <tr key={ped.id} className="hover:bg-slate-850 transition">
                            <td className="py-4 px-6 font-semibold text-white">{ped.numero_pedido}</td>
                            <td className="py-4 px-6">{ped.proveedor_nit}</td>
                            <td className="py-4 px-6 font-medium text-slate-200">{ped.proveedor_nombre}</td>
                            <td className="py-4 px-6">{ped.tipo_caseton}</td>
                            <td className="py-4 px-6 font-bold">{ped.cantidad_casetones}</td>
                            <td className="py-4 px-6 text-slate-400">{ped.fecha_creacion}</td>
                            <td className="py-4 px-6 text-center">
                              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusColor}`}>
                                {ped.estado_actual}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <button 
                                  onClick={() => handleOpenChangeState(ped)}
                                  className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-400 hover:text-cyan-300 rounded border border-slate-700 text-[10px] font-bold uppercase transition flex items-center gap-1"
                                  title="Cambiar Estado"
                                >
                                  <ArrowRightLeft className="w-3 h-3" />
                                  <span>Estado</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== VISTA 4: CONTROL DE INVENTARIOS ==================== */}
          {activeTab === 'inventario' && (
            <div className="space-y-6">
              {/* Encabezado */}
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-bold text-white">Control de Inventarios</h1>
                  <p className="text-slate-400 text-sm mt-1">Administra el stock de materias primas para la fabricación de casetones.</p>
                </div>
                <button 
                  onClick={handleOpenAjuste}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-2 px-4 rounded-lg shadow-lg shadow-cyan-900/30 text-xs tracking-wide uppercase flex items-center gap-1.5 transition active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajuste Manual</span>
                </button>
              </div>

              {/* Tarjetas de Resumen */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">Total Insumos</span>
                    <h3 className="text-3xl font-extrabold text-white mt-1">{materiales.length}</h3>
                  </div>
                  <div className="p-3 bg-slate-800 text-slate-300 rounded-lg border border-slate-700">
                    <Package className="w-6 h-6" />
                  </div>
                </div>

                <div className={`bg-slate-900 border rounded-xl p-5 shadow-lg flex items-center justify-between transition-all ${materialsLowStockCount > 0 ? 'border-red-900 bg-red-950/10' : 'border-slate-800'}`}>
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">Alertas de Stock Bajo</span>
                    <h3 className={`text-3xl font-extrabold mt-1 ${materialsLowStockCount > 0 ? 'text-red-500' : 'text-slate-400'}`}>{materialsLowStockCount}</h3>
                  </div>
                  <div className={`p-3 rounded-lg ${materialsLowStockCount > 0 ? 'bg-red-950 text-red-500' : 'bg-slate-800 text-slate-500'}`}>
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Barra de Búsqueda y Selector de Pestañas Secundarias (Materiales / Auditorías) */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg flex flex-col md:flex-row justify-between gap-4">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Search className="w-5 h-5" />
                  </div>
                  <input 
                    type="text" 
                    value={searchMaterial}
                    onChange={(e) => setSearchMaterial(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-slate-600 text-sm transition outline-none"
                    placeholder="Buscar materiales por nombre o categoría..."
                  />
                </div>
              </div>

              {/* Tabla de Materiales */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-950 text-slate-400 text-[10px] uppercase font-bold tracking-wider border-b border-slate-800">
                        <th className="py-4 px-6">Material</th>
                        <th className="py-4 px-6">Categoría</th>
                        <th className="py-4 px-6 text-right">Disponible</th>
                        <th className="py-4 px-6">Unidad</th>
                        <th className="py-4 px-6 text-right">Stock Mínimo</th>
                        <th className="py-4 px-6 text-center">Estado</th>
                        <th className="py-4 px-6">Última Actualización</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300 text-xs">
                      {materiales.filter(m => 
                        m.nombre_material.toLowerCase().includes(searchMaterial.toLowerCase()) ||
                        m.categoria.toLowerCase().includes(searchMaterial.toLowerCase())
                      ).map(mat => {
                        const esBajo = mat.cantidad_disponible <= mat.stock_minimo;
                        return (
                          <tr key={mat.id} className={`transition ${esBajo ? 'bg-red-950/10 border-l-2 border-red-500' : 'hover:bg-slate-850'}`}>
                            <td className="py-4 px-6 font-semibold text-white">{mat.nombre_material}</td>
                            <td className="py-4 px-6">{mat.categoria}</td>
                            <td className={`py-4 px-6 text-right font-extrabold ${esBajo ? 'text-red-400' : 'text-slate-200'}`}>
                              {mat.cantidad_disponible.toFixed(2)}
                            </td>
                            <td className="py-4 px-6 text-slate-400">{mat.unidad_medida}</td>
                            <td className="py-4 px-6 text-right font-medium text-slate-400">{mat.stock_minimo.toFixed(2)}</td>
                            <td className="py-4 px-6 text-center">
                              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${esBajo ? 'bg-red-950 text-red-500 border border-red-900/40' : 'bg-emerald-950 text-emerald-400 border border-emerald-800/40'}`}>
                                {esBajo ? 'Stock Bajo' : 'Óptimo'}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-slate-400">{mat.ultima_actualizacion}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Bitácora de Ajustes Manuales (HU14 Trazabilidad) */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  Bitácora de Ajustes de Inventario (HU14)
                </h3>
                
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {ajustesInventario.map(ajuste => (
                    <div key={ajuste.id} className="p-4 bg-slate-950 border border-slate-800/60 rounded-lg text-xs space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-cyan-400">{ajuste.nombre_material}</span>
                        <span className="text-slate-500 text-[10px]">{ajuste.fecha_ajuste}</span>
                      </div>
                      <div className="flex gap-4 text-slate-300">
                        <div>
                          Anterior: <span className="font-semibold text-slate-200">{ajuste.cantidad_anterior}</span>
                        </div>
                        <div>
                          Nuevo: <span className="font-semibold text-white">{ajuste.cantidad_nueva}</span>
                        </div>
                        <div className="text-[10px] px-1.5 py-0.2 bg-slate-800 text-slate-400 rounded">
                          {ajuste.tipo_ajuste}
                        </div>
                      </div>
                      <p className="text-slate-400 text-[11px] italic bg-slate-900/50 p-2 rounded border border-slate-900">
                        Justificación: "{ajuste.observaciones}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ==================== MODALES ==================== */}

      {/* 1. MODAL REGISTRAR/EDITAR PROVEEDOR */}
      {showProveedorModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">{proveedorEditMode ? 'Modificar Información del Proveedor' : 'Registrar Nuevo Proveedor'}</h3>
            
            <form onSubmit={handleSaveProveedor} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">NIT</label>
                  <input 
                    type="text" 
                    required
                    disabled={proveedorEditMode}
                    value={proveedorForm.nit}
                    onChange={(e) => setProveedorForm({ ...proveedorForm, nit: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="900.123.456-1"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Razón Social</label>
                  <input 
                    type="text" 
                    required
                    value={proveedorForm.razon_social}
                    onChange={(e) => setProveedorForm({ ...proveedorForm, razon_social: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none"
                    placeholder="Empresa S.A.S."
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Nombre de Contacto</label>
                <input 
                  type="text" 
                  required
                  value={proveedorForm.nombre_contacto}
                  onChange={(e) => setProveedorForm({ ...proveedorForm, nombre_contacto: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none"
                  placeholder="Juan Pérez"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Teléfono</label>
                  <input 
                    type="text" 
                    required
                    value={proveedorForm.telefono}
                    onChange={(e) => setProveedorForm({ ...proveedorForm, telefono: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none"
                    placeholder="3001234567"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Correo Electrónico</label>
                  <input 
                    type="email" 
                    required
                    value={proveedorForm.correo}
                    onChange={(e) => setProveedorForm({ ...proveedorForm, correo: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none"
                    placeholder="ventas@proveedor.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Dirección</label>
                <input 
                  type="text" 
                  required
                  value={proveedorForm.direccion}
                  onChange={(e) => setProveedorForm({ ...proveedorForm, direccion: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none"
                  placeholder="Calle 123 #45-67"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowProveedorModal(false)}
                  className="bg-slate-850 hover:bg-slate-800 text-slate-300 font-bold py-2 px-4 rounded-lg text-xs tracking-wide uppercase transition"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-2 px-4 rounded-lg text-xs tracking-wide uppercase transition shadow-md shadow-cyan-900/30"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. MODAL REGISTRAR PEDIDO */}
      {showPedidoModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">Registrar Pedido de Producción</h3>
            
            <form onSubmit={handleSavePedido} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Número de Pedido</label>
                  <input 
                    type="text" 
                    required
                    value={pedidoForm.numero_pedido}
                    onChange={(e) => setPedidoForm({ ...pedidoForm, numero_pedido: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none font-semibold text-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Proveedor Activo</label>
                  <select 
                    required
                    value={pedidoForm.proveedor_id}
                    onChange={(e) => setPedidoForm({ ...pedidoForm, proveedor_id: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none"
                  >
                    <option value="">Seleccione Proveedor...</option>
                    {proveedores.filter(p => p.estado === 'ACTIVO').map(p => (
                      <option key={p.id} value={p.id}>{p.razon_social} ({p.nit})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Tipo de Casetón</label>
                  <select 
                    value={pedidoForm.tipo_caseton}
                    onChange={(e) => setPedidoForm({ ...pedidoForm, tipo_caseton: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none"
                  >
                    <option value="Caseton de Lona">Casetón de Lona (Receta A)</option>
                    <option value="Caseton de Icopor">Casetón de Icopor (Receta B)</option>
                    <option value="Caseton de Guadua">Casetón de Guadua (Receta C)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Cantidad</label>
                  <input 
                    type="number" 
                    required
                    min="1"
                    value={pedidoForm.cantidad}
                    onChange={(e) => setPedidoForm({ ...pedidoForm, cantidad: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none font-bold text-slate-200"
                  />
                </div>
              </div>

              {/* Detalle visual de la receta (Simulación de Stored Procedure) */}
              <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-lg text-xs space-y-1.5">
                <span className="block font-bold text-[10px] uppercase text-cyan-500">Insumos proyectados (Receta de Casetón):</span>
                <div className="divide-y divide-slate-900">
                  {RECETAS[pedidoForm.tipo_caseton].map(item => (
                    <div key={item.nombre} className="py-1 flex justify-between text-slate-400">
                      <span>{item.nombre}</span>
                      <span className="font-semibold text-slate-200">{(item.cantidadPorUnidad * parseInt(pedidoForm.cantidad || 1)).toFixed(1)} {materiales.find(m => m.nombre_material === item.nombre)?.unidad_medida}</span>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-500 italic mt-2">Nota: El inventario se descontará únicamente al cambiar el estado a "En producción".</p>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Observaciones</label>
                <textarea 
                  value={pedidoForm.observaciones}
                  onChange={(e) => setPedidoForm({ ...pedidoForm, observaciones: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none h-20"
                  placeholder="Instrucciones especiales para producción..."
                />
              </div>

              {pedidoError && (
                <div className="text-red-500 text-xs font-semibold bg-red-950/20 border border-red-900/30 p-2.5 rounded-lg flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>{pedidoError}</span>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowPedidoModal(false)}
                  className="bg-slate-850 hover:bg-slate-800 text-slate-300 font-bold py-2 px-4 rounded-lg text-xs tracking-wide uppercase transition"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-2 px-4 rounded-lg text-xs tracking-wide uppercase transition shadow-md shadow-cyan-900/30"
                >
                  Registrar Pedido
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. MODAL CAMBIAR ESTADO PEDIDO (Verificando Recetas y Descontando) */}
      {showChangeStateModal && selectedPedidoForState && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">Modificar Estado de Producción</h3>
            <p className="text-xs text-slate-400">Actualiza secuencialmente la orden de fabricación: <span className="font-semibold text-white">{selectedPedidoForState.numero_pedido}</span></p>
            
            <div className="p-3 bg-slate-950 rounded-lg space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Estado Actual:</span>
                <span className="font-bold text-cyan-400">{selectedPedidoForState.estado_actual}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Casetones:</span>
                <span className="font-bold text-white">{selectedPedidoForState.cantidad_casetones}x {selectedPedidoForState.tipo_caseton}</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] uppercase font-bold text-slate-400">Seleccione Nuevo Estado:</label>
              <div className="grid grid-cols-2 gap-2">
                {['Pendiente', 'En producción', 'En proceso de entrega', 'Entregado', 'Cancelado'].map(st => {
                  const isCurrent = selectedPedidoForState.estado_actual === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      disabled={isCurrent}
                      onClick={() => handleApplyStateChange(st)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold uppercase transition flex items-center justify-center ${isCurrent ? 'bg-cyan-950/20 text-cyan-500 border border-cyan-800/20 cursor-not-allowed opacity-50' : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'}`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>

            {stateChangeError && (
              <div className="text-red-500 text-xs font-semibold bg-red-950/20 border border-red-900/30 p-2.5 rounded-lg flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <span>{stateChangeError}</span>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button 
                type="button"
                onClick={() => setShowChangeStateModal(false)}
                className="bg-slate-850 hover:bg-slate-800 text-slate-300 font-bold py-2 px-4 rounded-lg text-xs tracking-wide uppercase transition"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. MODAL AJUSTE MANUAL DE INVENTARIO (HU14 Justificación obligatoria) */}
      {showAjusteModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">Ajuste Manual de Inventario (HU14)</h3>
            
            <form onSubmit={handleSaveAjuste} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Material de Insumo</label>
                <select 
                  required
                  value={ajusteForm.material_id}
                  onChange={(e) => setAjusteForm({ ...ajusteForm, material_id: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none"
                >
                  {materiales.map(m => (
                    <option key={m.id} value={m.id}>{m.nombre_material} (Actual: {m.cantidad_disponible} {m.unidad_medida})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Nueva Cantidad Disponible</label>
                <input 
                  type="number" 
                  step="0.01"
                  required
                  value={ajusteForm.nueva_cantidad}
                  onChange={(e) => setAjusteForm({ ...ajusteForm, nueva_cantidad: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none font-bold text-slate-200"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Justificación del Ajuste (Obligatorio)</label>
                <textarea 
                  required
                  value={ajusteForm.observaciones}
                  onChange={(e) => setAjusteForm({ ...ajusteForm, observaciones: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-2 px-3 text-white text-xs outline-none h-24"
                  placeholder="Ej: Ajuste por conteo físico en bodega mensual, merma detectada..."
                />
              </div>

              {ajusteError && (
                <div className="text-red-500 text-xs font-semibold bg-red-950/20 border border-red-900/30 p-2.5 rounded-lg flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>{ajusteError}</span>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowAjusteModal(false)}
                  className="bg-slate-850 hover:bg-slate-800 text-slate-300 font-bold py-2 px-4 rounded-lg text-xs tracking-wide uppercase transition"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-2 px-4 rounded-lg text-xs tracking-wide uppercase transition shadow-md shadow-cyan-900/30"
                >
                  Registrar Ajuste
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
