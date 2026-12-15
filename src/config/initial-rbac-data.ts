export const initialMenuData = [
    {
        idMenu: 2,
        nombre: 'Home',
        icono: 'home',
        ruta: '/main/dashboard',
        orden: 1,
        anulado: false,
        submenus: []
    },
    {
        idMenu: 3,
        nombre: 'Donantes',
        icono: 'volunteer_activism',
        orden: 2,
        submenus: [
            {
                idSubmenu: 5,
                nombre: 'Donantes',
                ruta: '/main/pages/donantes/donantes',
                orden: 1
            },
            {
                idSubmenu: 6,
                nombre: 'Establecimientos',
                ruta: '/main/pages/donantes/establecimientos',
                orden: 2
            },
            {
                idSubmenu: 7,
                nombre: 'Histórico de Donaciones',
                ruta: '/main/pages/donantes/historico',
                orden: 3
            },
        ]
    },
    {
        idMenu: 4,
        nombre: 'Instituciones',
        icono: 'diversity_3',
        orden: 3,
        submenus: [
            {
                idSubmenu: 8,
                nombre: 'Tipos de Organización',
                ruta: '/main/pages/instituciones/tipo-org',
                orden: 1
            },
            {
                idSubmenu: 9,
                nombre: 'Tipos de Población',
                ruta: '/main/pages/instituciones/tipo-poblacion',
                orden: 2
            },
            {
                idSubmenu: 10,
                nombre: 'Instituciones',
                ruta: '/main/pages/instituciones/instituciones',
                orden: 3
            },
            {
                idSubmenu: 11,
                nombre: 'Distribuciones a Instituciones',
                ruta: '/main/pages/instituciones/distribuciones',
                orden: 4
            },
            {
                idSubmenu: 31,
                nombre: 'Planificación',
                ruta: '/main/pages/instituciones/planner',
                orden: 5
            },
        ]
    },
    {
        idMenu: 5,
        nombre: 'Inventario',
        icono: 'inventory_2',
        orden: 7,
        submenus: [
            {
                idSubmenu: 12,
                nombre: 'Bodegas',
                ruta: '/main/pages/inventario/bodegas',
                orden: 1
            },
            {
                idSubmenu: 13,
                nombre: 'Ubicaciones',
                ruta: '/main/pages/inventario/ubicaciones',
                orden: 2
            },
            {
                idSubmenu: 14,
                nombre: 'Grupos',
                ruta: '/main/pages/inventario/grupos',
                orden: 3
            },
            {
                idSubmenu: 15,
                nombre: 'Subgrupos',
                ruta: '/main/pages/inventario/subgrupos',
                orden: 4
            },
            {
                idSubmenu: 16,
                nombre: 'Categorías',
                ruta: '/main/pages/inventario/categorias',
                orden: 5
            },
            {
                idSubmenu: 17,
                nombre: 'Productos',
                ruta: '/main/pages/inventario/productos',
                orden: 6
            },
            {
                idSubmenu: 18,
                nombre: 'Nota de Ingreso',
                ruta: '/main/pages/inventario/emision-ing',
                orden: 7
            },
            {
                idSubmenu: 19,
                nombre: 'Nota de Egreso',
                ruta: '/main/pages/inventario/emision-eg',
                orden: 8
            },
            {
                idSubmenu: 20,
                nombre: 'Transferencia',
                ruta: '/main/pages/inventario/emision-transf',
                orden: 9
            },
            {
                idSubmenu: 54,
                nombre: 'Gestión de Productos Compuestos',
                ruta: '/main/pages/inventario/gestion-productos-compuestos',
                orden: 10
            },
            {
                idSubmenu: 21,
                nombre: 'Informe de Ingresos',
                ruta: '/main/pages/inventario/ingresos',
                orden: 11
            },
            {
                idSubmenu: 22,
                nombre: 'Informe de Egresos',
                ruta: '/main/pages/inventario/egresos',
                orden: 12
            },
            {
                idSubmenu: 23,
                nombre: 'Informe de Transferencias',
                ruta: '/main/pages/inventario/transferencias',
                orden: 13
            },
            {
                idSubmenu: 24,
                nombre: 'Stock',
                ruta: '/main/pages/inventario/stock',
                orden: 14
            },
            {
                idSubmenu: 25,
                nombre: 'Kardex',
                ruta: '/main/pages/inventario/kardex',
                orden: 15
            },
        ]
    },
    {
        idMenu: 6,
        nombre: 'Tiendita',
        icono: 'store',
        orden: 9,
        submenus: [
            {
                idSubmenu: 26,
                nombre: 'Beneficiarios',
                ruta: '/main/pages/tiendita/beneficiarios',
                orden: 1
            },
            {
                idSubmenu: 53,
                nombre: 'Empresas Patrocinadoras',
                ruta: '/main/pages/tiendita/empresas-patrocinadoras',
                orden: 2
            },
            {
                idSubmenu: 27,
                nombre: 'Asignación de Precios',
                ruta: '/main/pages/tiendita/precios',
                orden: 3
            },
            {
                idSubmenu: 28,
                nombre: 'Nuevo Comprobante',
                ruta: '/main/pages/tiendita/comprobante',
                orden: 4
            },
            {
                idSubmenu: 55,
                nombre: 'Pedido Corporativo',
                ruta: '/main/pages/tiendita/pedido-corporativo',
                orden: 5
            },
            {
                idSubmenu: 29,
                nombre: 'Informe de Comprobantes',
                ruta: '/main/pages/tiendita/comprobantes',
                orden: 6
            },
            {
                idSubmenu: 32,
                nombre: 'Saldos',
                ruta: '/main/pages/tiendita/saldos',
                orden: 7
            },
            {
                idSubmenu: 36,
                nombre: 'Impresión de Etiquetas',
                ruta: '/main/pages/tiendita/etiquetas',
                orden: 8
            },
            {
                idSubmenu: 39,
                nombre: 'Distribución de Productos',
                ruta: '/main/pages/tiendita/distribucion-productos',
                orden: 9
            },
            {
                idSubmenu: 56,
                nombre: 'Informe de Pedidos Corporativos',
                ruta: '/main/pages/tiendita/pedidos-corporativos',
                orden: 10
            },
        ]
    },
    {
        idMenu: 7,
        nombre: 'Administración',
        icono: 'settings',
        orden: 11,
        submenus: [
            {
                idSubmenu: 1,
                nombre: 'Roles',
                ruta: '/main/pages/admin/roles',
                orden: 3
            },
            {
                idSubmenu: 2,
                nombre: 'Usuarios',
                ruta: '/main/pages/admin/usuarios',
                orden: 4
            },
            {
                idSubmenu: 3,
                nombre: 'Empresa',
                ruta: '/main/pages/admin/empresa',
                orden: 5
            },
            {
                idSubmenu: 30,
                nombre: 'Configuración',
                ruta: '/main/pages/admin/settings',
                orden: 6
            },
            {
                idSubmenu: 33,
                nombre: 'Sectores',
                ruta: '/main/pages/admin/sectores',
                orden: 1
            },
            {
                idSubmenu: 42,
                nombre: 'Divisas',
                ruta: '/main/pages/admin/divisas',
                orden: 2
            },
        ]
    },
    {
        idMenu: 8,
        nombre: 'Seguridad',
        icono: 'lock',
        orden: 12,
        submenus: [
            {
                idSubmenu: 4,
                nombre: 'Bitácora',
                ruta: '/main/pages/seguridad/bitacora',
                orden: 1
            },
        ]
    },
    {
        idMenu: 9,
        nombre: 'Proyectos',
        icono: 'assignment',
        orden: 6,
        submenus: [
            {
                idSubmenu: 34,
                nombre: 'Proyectos',
                ruta: '/main/pages/proyectos/proyectos',
                orden: 1
            },
            {
                idSubmenu: 57,
                nombre: 'Beneficiarios de proyectos',
                ruta: '/main/pages/proyectos/beneficiarios-proyectos',
                orden: 2
            },
            {
                idSubmenu: 58,
                nombre: 'Asistencia de beneficiarios',
                ruta: '/main/pages/proyectos/asistencias',
                orden: 3
            },
            {
                idSubmenu: 60,
                nombre: 'Asistencia semanal de beneficiarios',
                ruta: '/main/pages/proyectos/asistencias-semanales',
                orden: 4
            },            
            {
                idSubmenu: 59,
                nombre: 'Seguimiento nutricional',
                ruta: '/main/pages/proyectos/seguimiento-nutricional',
                orden: 5
            },
        ]
    },
    {
        idMenu: 10,
        nombre: 'Mapeo',
        icono: 'map',
        orden: 5,
        submenus: [
            {
                idSubmenu: 35,
                nombre: 'Mapeo de Entidades',
                ruta: '/main/pages/mapeo/mapeo',
                orden: 1
            },
        ]
    },
    {
        idMenu: 11,
        nombre: 'Voluntariado',
        icono: 'front_hand',
        orden: 4,
        submenus: [
            {
                idSubmenu: 37,
                nombre: 'Voluntarios',
                ruta: '/main/pages/voluntariado/voluntarios',
                orden: 1
            },
            {
                idSubmenu: 38,
                nombre: 'Asistencia de Voluntarios',
                ruta: '/main/pages/voluntariado/asistencias',
                orden: 2
            }
        ]
    },
    {
        idMenu: 12,
        nombre: 'Dirección',
        icono: 'insights',
        orden: 10,
        submenus: [
            {
                idSubmenu: 40,
                nombre: 'Tableros BI',
                ruta: '/main/pages/direccion/tableros',
                orden: 1
            },
            {
                idSubmenu: 41,
                nombre: 'Visualización de Tableros BI',
                ruta: '/main/pages/direccion/visualizacion-tableros',
                orden: 2
            }
        ]
    },
    {
        idMenu: 13,
        nombre: 'Tesoreria',
        icono: 'point_of_sale',
        orden: 8,
        submenus: [
            {
                idSubmenu: 43,
                nombre: 'Caja y Bancos',
                ruta: '/main/pages/tesoreria/cajas-bancos',
                orden: 1
            },
            {
                idSubmenu: 44,
                nombre: 'Rubros',
                ruta: '/main/pages/tesoreria/rubros',
                orden: 2
            },

            {
                idSubmenu: 45,
                nombre: 'Apertura de Caja',
                ruta: '/main/pages/tesoreria/apertura',
                orden: 3
            },
            {
                idSubmenu: 46,
                nombre: 'Nuevo Vale de Caja',
                ruta: '/main/pages/tesoreria/vale-caja',
                orden: 4
            },
            {
                idSubmenu: 47,
                nombre: 'Cierre de Caja',
                ruta: '/main/pages/tesoreria/cierre',
                orden: 5
            },
            {
                idSubmenu: 51,
                nombre: 'Depósito',
                ruta: '/main/pages/tesoreria/deposito',
                orden: 6
            },
            {
                idSubmenu: 48,
                nombre: 'Estado de Cuenta',
                ruta: '/main/pages/tesoreria/estado-cuenta',
                orden: 7
            },
            {
                idSubmenu: 49,
                nombre: 'Informe de Aperturas/Cierres',
                ruta: '/main/pages/tesoreria/aperturas-cierres',
                orden: 8
            },
            {
                idSubmenu: 50,
                nombre: 'Informe de Vales de Caja',
                ruta: '/main/pages/tesoreria/vales-caja',
                orden: 9
            },
            {
                idSubmenu: 52,
                nombre: 'Informe de Depósitos',
                ruta: '/main/pages/tesoreria/depositos',
                orden: 10
            }
        ]
    }
];
//último submenuId: 60

export const initialSpecialPermissionsData = [
    { idPermiso: 1, codigo: 'DSB-SHOW-TIENDITA', anulado: false },
    { idPermiso: 2, codigo: 'DSB-SHOW-VOLUNTARIADO', anulado: false },
    { idPermiso: 3, codigo: 'DSB-SHOW-INVENTARIO', anulado: false },
    { idPermiso: 4, codigo: 'DSB-SHOW-INSTITUCIONES', anulado: false },
    { idPermiso: 5, codigo: 'DSB-SHOW-PROYECTOS', anulado: false },
];

export const initialCountersData = [
    { idContador: 1, nombre: 'gruposProducto', prefijo: 'GRP', estado: true, numFormato: 3 },
    { idContador: 2, nombre: 'subgruposProducto', prefijo: 'SUBGRP', estado: true, numFormato: 3 },
    { idContador: 3, nombre: 'categorias', prefijo: 'CAT', estado: true, numFormato: 3 },
    { idContador: 4, nombre: 'donantes', prefijo: 'DON', estado: true, numFormato: 3 },
    { idContador: 5, nombre: 'productos', prefijo: 'P', estado: true, numFormato: 4 },
    { idContador: 6, nombre: 'beneficiarios', prefijo: 'BEN', estado: true, numFormato: 4 },
    { idContador: 7, nombre: 'establecimientos', prefijo: 'ESTDON', estado: true, numFormato: 3 },
    { idContador: 8, nombre: 'tiposOrg', prefijo: 'TIPORG', estado: true, numFormato: 3 },
    { idContador: 9, nombre: 'tiposPoblacion', prefijo: 'TIPPOB', estado: true, numFormato: 3 },
    { idContador: 10, nombre: 'instituciones', prefijo: 'INS', estado: true, numFormato: 3 },
    { idContador: 11, nombre: 'sectores', prefijo: 'SEC', estado: true, numFormato: 3 },
    { idContador: 12, nombre: 'proyectos', prefijo: 'PRY', estado: true, numFormato: 4 },
    { idContador: 13, nombre: 'barcodeProducto', prefijo: '900', estado: true, numFormato: 9 },
    { idContador: 14, nombre: 'voluntarios', prefijo: 'VOL', estado: true, numFormato: 4 },
    { idContador: 15, nombre: 'tableros', prefijo: 'TAB', estado: true, numFormato: 3 },
    { idContador: 16, nombre: 'productosCompuestos', prefijo: 'PC', estado: true, numFormato: 4 },
    { idContador: 17, nombre: 'empresaPatrocinadora', prefijo: 'EMP', estado: true, numFormato: 3 },
    { idContador: 18, nombre: 'beneficiariosProyecto', prefijo: 'BP', estado: true, numFormato: 4 },
];

export const initialEstadoCivilData = [
    { id: 1, codigo: 'SOLTERO', nombre: 'Soltero/a', anulado: false },
    { id: 2, codigo: 'CASADO', nombre: 'Casado/a', anulado: false },
    { id: 3, codigo: 'DIVORCIADO', nombre: 'Divorciado/a', anulado: false },
    { id: 4, codigo: 'VIUDO', nombre: 'Viudo/a', anulado: false },
    { id: 5, codigo: 'UNION_LIBRE', nombre: 'Unión libre', anulado: false },
];

export const initialAutoidentificacionEtnicaData = [
    { id: 1, codigo: 'MESTIZO', nombre: 'Mestizo/a', anulado: false },
    { id: 2, codigo: 'INDIGENA', nombre: 'Indígena', anulado: false },
    { id: 3, codigo: 'AFROECUATORIANO', nombre: 'Afroecuatoriano/a', anulado: false },
    { id: 4, codigo: 'MONTUBIO', nombre: 'Montubio/a', anulado: false },
    { id: 5, codigo: 'BLANCO', nombre: 'Blanco/a', anulado: false },
    { id: 6, codigo: 'OTRO', nombre: 'Otro/a', anulado: false }
];