-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Mar 10, 2026 at 05:08 PM
-- Server version: 11.8.3-MariaDB-log
-- PHP Version: 7.2.34

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `u511863531_IOGroupBD`
--

-- --------------------------------------------------------

--
-- Table structure for table `AuditLog`
--

CREATE TABLE `AuditLog` (
  `id_log` int(11) NOT NULL,
  `id_usuario` int(11) DEFAULT NULL,
  `tabla_afectada` varchar(50) NOT NULL,
  `id_registro` int(11) DEFAULT NULL,
  `accion` enum('INSERT','UPDATE','DELETE','LOGIN','LOGOUT') NOT NULL,
  `datos_anteriores` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`datos_anteriores`)),
  `datos_nuevos` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`datos_nuevos`)),
  `ip_address` varchar(45) DEFAULT NULL,
  `fecha_hora` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `CalendarioRecojo`
--

CREATE TABLE `CalendarioRecojo` (
  `id` int(11) NOT NULL,
  `mes` int(11) NOT NULL COMMENT 'Mes (1-12)',
  `anio` int(11) NOT NULL COMMENT 'Año',
  `dias_json` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'JSON con formato {"YYYY-MM-DD": ["distrito1", "distrito2"], ...}' CHECK (json_valid(`dias_json`)),
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Calendario de asignación de distritos por día del mes';

-- --------------------------------------------------------

--
-- Table structure for table `Cliente`
--

CREATE TABLE `Cliente` (
  `id_cliente` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `tipo_documento` enum('DNI','Carnet de Extranjeria','RUC','Otro') DEFAULT 'DNI',
  `dni` varchar(15) DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `ContratoLaboral`
--

CREATE TABLE `ContratoLaboral` (
  `id_contrato_laboral` int(11) NOT NULL,
  `id_empleado` int(11) NOT NULL,
  `cargo` varchar(100) NOT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date DEFAULT NULL,
  `sueldo` decimal(10,2) DEFAULT NULL,
  `tipo_contrato` enum('indefinido','plazo_fijo','por_obra','practicas') DEFAULT 'indefinido',
  `doc_escaneado` varchar(255) DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `ContratoServicio`
--

CREATE TABLE `ContratoServicio` (
  `id_contrato` int(11) NOT NULL,
  `id_sede` int(11) NOT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date DEFAULT NULL,
  `frecuencia` enum('diario','semanal','quincenal','mensual','bimestral','trimestral','eventual') NOT NULL,
  `peso_limite_kg` decimal(10,2) DEFAULT NULL,
  `tarifa_adicional_kg` decimal(10,2) DEFAULT NULL,
  `tarifa` decimal(10,2) NOT NULL,
  `tipo_tarifa` enum('por_servicio','por_kg','mensual_fijo') DEFAULT 'por_servicio',
  `doc_escaneado` varchar(255) DEFAULT NULL,
  `comprobante_pago` varchar(500) DEFAULT NULL,
  `observaciones` text DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Egreso`
--

CREATE TABLE `Egreso` (
  `id_egreso` int(11) NOT NULL,
  `categoria` enum('operativo','fijo','nomina','administrativo','extraordinario') NOT NULL,
  `subcategoria` varchar(50) NOT NULL,
  `descripcion` varchar(255) NOT NULL,
  `monto` decimal(10,2) NOT NULL,
  `fecha` date NOT NULL,
  `id_ruta` int(11) DEFAULT NULL COMMENT 'Ruta asociada para gastos operativos',
  `id_vehiculo` int(11) DEFAULT NULL COMMENT 'Vehículo asociado para gastos de mantenimiento',
  `comprobante` varchar(100) DEFAULT NULL COMMENT 'Número de factura/boleta',
  `observaciones` text DEFAULT NULL,
  `id_usuario` int(11) NOT NULL COMMENT 'Usuario que registró el gasto',
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `EgresoSubcategoria`
--

CREATE TABLE `EgresoSubcategoria` (
  `id_subcategoria` int(11) NOT NULL,
  `categoria` enum('operativo','fijo','nomina','administrativo','extraordinario') NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `descripcion` varchar(100) DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Empleado`
--

CREATE TABLE `Empleado` (
  `id_empleado` int(11) NOT NULL,
  `dni` varchar(8) NOT NULL,
  `nombres` varchar(100) NOT NULL,
  `apellidos` varchar(100) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `fecha_nacimiento` date DEFAULT NULL,
  `licencia_conducir` varchar(20) DEFAULT NULL,
  `categoria_licencia` varchar(10) DEFAULT NULL,
  `fecha_venc_licencia` date DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Empresa`
--

CREATE TABLE `Empresa` (
  `id_empresa` int(11) NOT NULL,
  `id_cliente` int(11) NOT NULL,
  `razon_social` varchar(200) NOT NULL,
  `rubro` varchar(100) DEFAULT NULL,
  `ruc` varchar(11) NOT NULL,
  `direccion_fiscal` varchar(255) DEFAULT NULL,
  `distrito` varchar(100) DEFAULT NULL,
  `provincia` varchar(100) DEFAULT NULL,
  `departamento` varchar(100) DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Factura`
--

CREATE TABLE `Factura` (
  `id_factura` int(11) NOT NULL,
  `id_servicio` int(11) NOT NULL,
  `numero_factura` varchar(50) NOT NULL,
  `doc_escaneado` varchar(500) DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `FirmaDigital`
--

CREATE TABLE `FirmaDigital` (
  `id_firma` int(11) NOT NULL,
  `id_proceso` int(11) NOT NULL,
  `token` varchar(64) NOT NULL,
  `firmado` tinyint(1) DEFAULT 0,
  `firma_imagen` varchar(500) DEFAULT NULL,
  `ip_firmante` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_firma` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `GestionCobranza`
--

CREATE TABLE `GestionCobranza` (
  `id` int(11) NOT NULL,
  `id_servicio` int(11) NOT NULL,
  `id_sede` int(11) NOT NULL,
  `tipo_gestion` enum('whatsapp','llamada','visita') NOT NULL,
  `resultado` enum('contactado','no_contesta','promesa_pago','pagado','rechazado') NOT NULL,
  `observaciones` text DEFAULT NULL,
  `fecha_proxima_gestion` date DEFAULT NULL,
  `gestionado_por` int(11) DEFAULT NULL,
  `fecha_gestion` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Guia`
--

CREATE TABLE `Guia` (
  `id_guia` int(11) NOT NULL,
  `id_servicio` int(11) NOT NULL,
  `serie` varchar(10) DEFAULT NULL,
  `numero_guia` varchar(20) NOT NULL,
  `fecha_emision` date DEFAULT NULL,
  `punto_partida` varchar(255) DEFAULT NULL,
  `punto_llegada` varchar(255) DEFAULT NULL,
  `doc_escaneado` varchar(255) DEFAULT NULL,
  `observaciones` text DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `IngresoNuevoCliente`
--

CREATE TABLE `IngresoNuevoCliente` (
  `id` int(11) NOT NULL,
  `id_contrato` int(11) NOT NULL,
  `id_sede` int(11) NOT NULL,
  `meses_pagados` int(11) NOT NULL,
  `monto_total` decimal(10,2) NOT NULL,
  `fecha_pago` date NOT NULL,
  `metodo_pago` varchar(50) DEFAULT NULL,
  `observaciones` text DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Manifiesto`
--

CREATE TABLE `Manifiesto` (
  `id_manifiesto` int(11) NOT NULL,
  `id_servicio` int(11) NOT NULL,
  `numero_manifiesto` varchar(50) DEFAULT NULL,
  `tipo_residuo` varchar(100) DEFAULT NULL,
  `codigo_residuo` varchar(20) DEFAULT NULL,
  `descripcion_residuo` text DEFAULT NULL,
  `peso_kg` decimal(10,2) DEFAULT NULL,
  `unidad_medida` varchar(20) DEFAULT 'kg',
  `cantidad_bultos` int(11) DEFAULT NULL,
  `nombre_responsable` varchar(100) DEFAULT NULL,
  `cargo_responsable` varchar(100) DEFAULT NULL,
  `dni_responsable` varchar(15) DEFAULT NULL,
  `doc_escaneado` varchar(255) DEFAULT NULL,
  `observaciones` text DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `NewsletterSubscriber`
--

CREATE TABLE `NewsletterSubscriber` (
  `id_subscriber` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `codigo_descuento` varchar(50) NOT NULL,
  `descuento_usado` tinyint(1) DEFAULT 0,
  `activo` tinyint(1) DEFAULT 1,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `pagina_origen` varchar(255) DEFAULT NULL,
  `fecha_suscripcion` datetime DEFAULT current_timestamp(),
  `fecha_uso_descuento` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Planta`
--

CREATE TABLE `Planta` (
  `id_planta` int(11) NOT NULL,
  `razon_social` varchar(200) NOT NULL,
  `ruc` varchar(11) NOT NULL,
  `nombre_comercial` varchar(200) DEFAULT NULL,
  `direccion` varchar(255) NOT NULL,
  `distrito` varchar(100) DEFAULT NULL,
  `provincia` varchar(100) DEFAULT NULL,
  `departamento` varchar(100) DEFAULT NULL,
  `tipo_tratamiento` varchar(100) DEFAULT NULL,
  `codigo_eps` varchar(50) DEFAULT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `contacto_nombre` varchar(100) DEFAULT NULL,
  `contacto_email` varchar(100) DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `ProcesoAlta`
--

CREATE TABLE `ProcesoAlta` (
  `id_proceso` int(11) NOT NULL,
  `datos_json` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`datos_json`)),
  `etapa_actual` int(11) DEFAULT 1,
  `id_usuario_creador` int(11) DEFAULT NULL,
  `id_usuario_modificador` int(11) DEFAULT NULL,
  `doc_generado` varchar(255) DEFAULT NULL,
  `doc_firmado` varchar(255) DEFAULT NULL,
  `comprobante_pago` varchar(255) DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Prospecto`
--

CREATE TABLE `Prospecto` (
  `id_prospecto` int(11) NOT NULL,
  `nombre_comercial` varchar(200) NOT NULL,
  `tipo_cliente` enum('persona','empresa') DEFAULT 'persona',
  `ruc` varchar(11) DEFAULT NULL,
  `dni` varchar(15) DEFAULT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `distrito` varchar(100) DEFAULT NULL,
  `fuente` varchar(50) DEFAULT NULL,
  `estado` enum('nuevo','contactado','interesado','propuesta','negociacion','ganado','perdido') DEFAULT 'nuevo',
  `valor_potencial` decimal(10,2) DEFAULT NULL,
  `notas` text DEFAULT NULL,
  `id_usuario_asignado` int(11) DEFAULT NULL,
  `fecha_proximo_contacto` date DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Ruta`
--

CREATE TABLE `Ruta` (
  `id_ruta` int(11) NOT NULL,
  `id_vehiculo` int(11) NOT NULL,
  `codigo_ruta` varchar(50) DEFAULT NULL,
  `fecha` date NOT NULL,
  `hora_salida` time DEFAULT NULL,
  `hora_retorno` time DEFAULT NULL,
  `km_inicial` int(11) DEFAULT NULL,
  `km_final` int(11) DEFAULT NULL,
  `estado` enum('programada','en_curso','completada','cancelada') DEFAULT 'programada',
  `observaciones` text DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `id_chofer` int(11) DEFAULT NULL,
  `id_ayudante` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Sede`
--

CREATE TABLE `Sede` (
  `id_sede` int(11) NOT NULL,
  `id_empresa` int(11) NOT NULL,
  `nombre_comercial` varchar(200) NOT NULL,
  `direccion` varchar(255) NOT NULL,
  `distrito` varchar(100) DEFAULT NULL,
  `provincia` varchar(100) DEFAULT NULL,
  `departamento` varchar(100) DEFAULT NULL,
  `referencia` text DEFAULT NULL,
  `coordenadas_gps` varchar(50) DEFAULT NULL,
  `contacto_nombre` varchar(100) DEFAULT NULL,
  `contacto_telefono` varchar(20) DEFAULT NULL,
  `contacto_telefono_2` varchar(20) DEFAULT NULL,
  `contacto_email` varchar(100) DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Servicio`
--

CREATE TABLE `Servicio` (
  `id_servicio` int(11) NOT NULL,
  `id_sede` int(11) NOT NULL,
  `id_ruta` int(11) DEFAULT NULL,
  `id_planta` int(11) DEFAULT NULL,
  `id_contrato` int(11) DEFAULT NULL,
  `mes_servicio` varchar(50) DEFAULT NULL,
  `fecha_ejecucion` date DEFAULT NULL,
  `estado` enum('programado','en_curso','completado','cancelado') DEFAULT 'completado',
  `estado_pago` enum('pendiente','pagado') DEFAULT 'pendiente',
  `fecha_pago` date DEFAULT NULL,
  `forma_pago` varchar(50) DEFAULT NULL,
  `residuo` enum('BIOCONTAMINADO','ESPECIAL','ANIMAL CONTAMINADO','MERMA Y/O DESMEDRO') DEFAULT NULL,
  `observaciones` text DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `ServicioEmpleado`
--

CREATE TABLE `ServicioEmpleado` (
  `id_servicio_empleado` int(11) NOT NULL,
  `id_servicio` int(11) NOT NULL,
  `id_empleado` int(11) NOT NULL,
  `rol` enum('conductor','ayudante','supervisor') DEFAULT 'ayudante',
  `fecha_creacion` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Usuario`
--

CREATE TABLE `Usuario` (
  `id_usuario` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `nombre_completo` varchar(100) NOT NULL,
  `rol` enum('admin','editor','viewer','vendedor') DEFAULT 'viewer',
  `email` varchar(100) DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `ultimo_acceso` datetime DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `UsuarioPermiso`
--

CREATE TABLE `UsuarioPermiso` (
  `id_permiso` int(11) NOT NULL,
  `id_usuario` int(11) NOT NULL,
  `modulo` varchar(50) NOT NULL,
  `puede_ver` tinyint(1) DEFAULT 1,
  `puede_editar` tinyint(1) DEFAULT 0,
  `fecha_creacion` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Vehiculo`
--

CREATE TABLE `Vehiculo` (
  `id_vehiculo` int(11) NOT NULL,
  `placa` varchar(10) NOT NULL,
  `marca` varchar(50) DEFAULT NULL,
  `modelo` varchar(50) DEFAULT NULL,
  `anio` int(11) DEFAULT NULL,
  `color` varchar(30) DEFAULT NULL,
  `tonelaje_max` decimal(6,2) DEFAULT NULL,
  `tipo` enum('camion','furgoneta','camioneta','otro') DEFAULT 'camion',
  `numero_motor` varchar(50) DEFAULT NULL,
  `numero_chasis` varchar(50) DEFAULT NULL,
  `fecha_venc_soat` date DEFAULT NULL,
  `fecha_venc_revision` date DEFAULT NULL,
  `fecha_venc_mtc` date DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_modificacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Stand-in structure for view `vw_DocumentosPorVencer`
-- (See below for the actual view)
--
CREATE TABLE `vw_DocumentosPorVencer` (
`tipo_documento` varchar(16)
,`documento` varchar(212)
,`descripcion` varchar(201)
,`fecha_vencimiento` date
,`dias_restantes` int(8)
,`estado` varchar(11)
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vw_ServiciosCompleto`
-- (See below for the actual view)
--
CREATE TABLE `vw_ServiciosCompleto` (
`id_servicio` int(11)
,`mes_servicio` varchar(50)
,`fecha_ejecucion` date
,`estado` enum('programado','en_curso','completado','cancelado')
,`sede_nombre` varchar(200)
,`sede_direccion` varchar(255)
,`empresa_razon_social` varchar(200)
,`empresa_ruc` varchar(11)
,`cliente_nombre` varchar(100)
,`planta_nombre` varchar(200)
,`codigo_ruta` varchar(50)
,`vehiculo_placa` varchar(10)
,`peso_kg` decimal(10,2)
,`tipo_residuo` varchar(100)
,`numero_factura` varchar(50)
,`estado_pago` enum('pendiente','pagado')
,`residuo` enum('BIOCONTAMINADO','ESPECIAL','ANIMAL CONTAMINADO','MERMA Y/O DESMEDRO')
,`observaciones` text
);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `AuditLog`
--
ALTER TABLE `AuditLog`
  ADD PRIMARY KEY (`id_log`),
  ADD KEY `id_usuario` (`id_usuario`);

--
-- Indexes for table `CalendarioRecojo`
--
ALTER TABLE `CalendarioRecojo`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_mes_anio` (`mes`,`anio`);

--
-- Indexes for table `Cliente`
--
ALTER TABLE `Cliente`
  ADD PRIMARY KEY (`id_cliente`);

--
-- Indexes for table `ContratoLaboral`
--
ALTER TABLE `ContratoLaboral`
  ADD PRIMARY KEY (`id_contrato_laboral`),
  ADD KEY `id_empleado` (`id_empleado`);

--
-- Indexes for table `ContratoServicio`
--
ALTER TABLE `ContratoServicio`
  ADD PRIMARY KEY (`id_contrato`),
  ADD KEY `id_sede` (`id_sede`);

--
-- Indexes for table `Egreso`
--
ALTER TABLE `Egreso`
  ADD PRIMARY KEY (`id_egreso`),
  ADD KEY `id_usuario` (`id_usuario`),
  ADD KEY `idx_egreso_fecha` (`fecha`),
  ADD KEY `idx_egreso_categoria` (`categoria`),
  ADD KEY `idx_egreso_subcategoria` (`subcategoria`),
  ADD KEY `idx_egreso_ruta` (`id_ruta`),
  ADD KEY `idx_egreso_vehiculo` (`id_vehiculo`);

--
-- Indexes for table `EgresoSubcategoria`
--
ALTER TABLE `EgresoSubcategoria`
  ADD PRIMARY KEY (`id_subcategoria`),
  ADD UNIQUE KEY `unique_categoria_nombre` (`categoria`,`nombre`);

--
-- Indexes for table `Empleado`
--
ALTER TABLE `Empleado`
  ADD PRIMARY KEY (`id_empleado`),
  ADD UNIQUE KEY `dni` (`dni`);

--
-- Indexes for table `Empresa`
--
ALTER TABLE `Empresa`
  ADD PRIMARY KEY (`id_empresa`),
  ADD UNIQUE KEY `ruc` (`ruc`),
  ADD KEY `id_cliente` (`id_cliente`);

--
-- Indexes for table `Factura`
--
ALTER TABLE `Factura`
  ADD PRIMARY KEY (`id_factura`),
  ADD KEY `id_servicio` (`id_servicio`);

--
-- Indexes for table `FirmaDigital`
--
ALTER TABLE `FirmaDigital`
  ADD PRIMARY KEY (`id_firma`),
  ADD UNIQUE KEY `token` (`token`),
  ADD KEY `id_proceso` (`id_proceso`);

--
-- Indexes for table `GestionCobranza`
--
ALTER TABLE `GestionCobranza`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_gestion_servicio` (`id_servicio`),
  ADD KEY `idx_gestion_sede` (`id_sede`),
  ADD KEY `idx_gestion_fecha` (`fecha_gestion`),
  ADD KEY `idx_gestion_resultado` (`resultado`);

--
-- Indexes for table `Guia`
--
ALTER TABLE `Guia`
  ADD PRIMARY KEY (`id_guia`),
  ADD KEY `id_servicio` (`id_servicio`);

--
-- Indexes for table `IngresoNuevoCliente`
--
ALTER TABLE `IngresoNuevoCliente`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_ingreso_nuevo_sede` (`id_sede`),
  ADD KEY `idx_ingreso_nuevo_fecha` (`fecha_pago`),
  ADD KEY `idx_ingreso_nuevo_contrato` (`id_contrato`);

--
-- Indexes for table `Manifiesto`
--
ALTER TABLE `Manifiesto`
  ADD PRIMARY KEY (`id_manifiesto`),
  ADD KEY `id_servicio` (`id_servicio`);

--
-- Indexes for table `NewsletterSubscriber`
--
ALTER TABLE `NewsletterSubscriber`
  ADD PRIMARY KEY (`id_subscriber`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `idx_newsletter_email` (`email`),
  ADD KEY `idx_newsletter_codigo` (`codigo_descuento`);

--
-- Indexes for table `Planta`
--
ALTER TABLE `Planta`
  ADD PRIMARY KEY (`id_planta`),
  ADD UNIQUE KEY `ruc` (`ruc`);

--
-- Indexes for table `ProcesoAlta`
--
ALTER TABLE `ProcesoAlta`
  ADD PRIMARY KEY (`id_proceso`);

--
-- Indexes for table `Prospecto`
--
ALTER TABLE `Prospecto`
  ADD PRIMARY KEY (`id_prospecto`),
  ADD KEY `id_usuario_asignado` (`id_usuario_asignado`);

--
-- Indexes for table `Ruta`
--
ALTER TABLE `Ruta`
  ADD PRIMARY KEY (`id_ruta`),
  ADD KEY `id_vehiculo` (`id_vehiculo`),
  ADD KEY `id_chofer` (`id_chofer`),
  ADD KEY `id_ayudante` (`id_ayudante`);

--
-- Indexes for table `Sede`
--
ALTER TABLE `Sede`
  ADD PRIMARY KEY (`id_sede`),
  ADD KEY `id_empresa` (`id_empresa`);

--
-- Indexes for table `Servicio`
--
ALTER TABLE `Servicio`
  ADD PRIMARY KEY (`id_servicio`),
  ADD KEY `id_sede` (`id_sede`),
  ADD KEY `id_ruta` (`id_ruta`),
  ADD KEY `id_planta` (`id_planta`);

--
-- Indexes for table `ServicioEmpleado`
--
ALTER TABLE `ServicioEmpleado`
  ADD PRIMARY KEY (`id_servicio_empleado`),
  ADD UNIQUE KEY `unique_servicio_empleado` (`id_servicio`,`id_empleado`),
  ADD KEY `id_empleado` (`id_empleado`);

--
-- Indexes for table `Usuario`
--
ALTER TABLE `Usuario`
  ADD PRIMARY KEY (`id_usuario`),
  ADD UNIQUE KEY `username` (`username`);

--
-- Indexes for table `UsuarioPermiso`
--
ALTER TABLE `UsuarioPermiso`
  ADD PRIMARY KEY (`id_permiso`),
  ADD UNIQUE KEY `unique_usuario_modulo` (`id_usuario`,`modulo`),
  ADD KEY `idx_permiso_usuario` (`id_usuario`);

--
-- Indexes for table `Vehiculo`
--
ALTER TABLE `Vehiculo`
  ADD PRIMARY KEY (`id_vehiculo`),
  ADD UNIQUE KEY `placa` (`placa`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `AuditLog`
--
ALTER TABLE `AuditLog`
  MODIFY `id_log` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `CalendarioRecojo`
--
ALTER TABLE `CalendarioRecojo`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Cliente`
--
ALTER TABLE `Cliente`
  MODIFY `id_cliente` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `ContratoLaboral`
--
ALTER TABLE `ContratoLaboral`
  MODIFY `id_contrato_laboral` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `ContratoServicio`
--
ALTER TABLE `ContratoServicio`
  MODIFY `id_contrato` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Egreso`
--
ALTER TABLE `Egreso`
  MODIFY `id_egreso` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `EgresoSubcategoria`
--
ALTER TABLE `EgresoSubcategoria`
  MODIFY `id_subcategoria` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Empleado`
--
ALTER TABLE `Empleado`
  MODIFY `id_empleado` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Empresa`
--
ALTER TABLE `Empresa`
  MODIFY `id_empresa` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Factura`
--
ALTER TABLE `Factura`
  MODIFY `id_factura` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `FirmaDigital`
--
ALTER TABLE `FirmaDigital`
  MODIFY `id_firma` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `GestionCobranza`
--
ALTER TABLE `GestionCobranza`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Guia`
--
ALTER TABLE `Guia`
  MODIFY `id_guia` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `IngresoNuevoCliente`
--
ALTER TABLE `IngresoNuevoCliente`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Manifiesto`
--
ALTER TABLE `Manifiesto`
  MODIFY `id_manifiesto` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `NewsletterSubscriber`
--
ALTER TABLE `NewsletterSubscriber`
  MODIFY `id_subscriber` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Planta`
--
ALTER TABLE `Planta`
  MODIFY `id_planta` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `ProcesoAlta`
--
ALTER TABLE `ProcesoAlta`
  MODIFY `id_proceso` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Prospecto`
--
ALTER TABLE `Prospecto`
  MODIFY `id_prospecto` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Ruta`
--
ALTER TABLE `Ruta`
  MODIFY `id_ruta` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Sede`
--
ALTER TABLE `Sede`
  MODIFY `id_sede` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Servicio`
--
ALTER TABLE `Servicio`
  MODIFY `id_servicio` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `ServicioEmpleado`
--
ALTER TABLE `ServicioEmpleado`
  MODIFY `id_servicio_empleado` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Usuario`
--
ALTER TABLE `Usuario`
  MODIFY `id_usuario` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `UsuarioPermiso`
--
ALTER TABLE `UsuarioPermiso`
  MODIFY `id_permiso` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Vehiculo`
--
ALTER TABLE `Vehiculo`
  MODIFY `id_vehiculo` int(11) NOT NULL AUTO_INCREMENT;

-- --------------------------------------------------------

--
-- Structure for view `vw_DocumentosPorVencer`
--
DROP TABLE IF EXISTS `vw_DocumentosPorVencer`;

CREATE ALGORITHM=UNDEFINED DEFINER=`u511863531_Sebastian`@`127.0.0.1` SQL SECURITY DEFINER VIEW `vw_DocumentosPorVencer`  AS SELECT 'Vehiculo' AS `tipo_documento`, concat(`Vehiculo`.`placa`,' - SOAT') AS `documento`, concat('Vehículo ',`Vehiculo`.`placa`,' - ',`Vehiculo`.`marca`,' ',`Vehiculo`.`modelo`) AS `descripcion`, `Vehiculo`.`fecha_venc_soat` AS `fecha_vencimiento`, to_days(`Vehiculo`.`fecha_venc_soat`) - to_days(curdate()) AS `dias_restantes`, CASE WHEN `Vehiculo`.`fecha_venc_soat` < curdate() THEN 'VENCIDO' WHEN to_days(`Vehiculo`.`fecha_venc_soat`) - to_days(curdate()) <= 7 THEN 'CRITICO' WHEN to_days(`Vehiculo`.`fecha_venc_soat`) - to_days(curdate()) <= 30 THEN 'ADVERTENCIA' ELSE 'OK' END AS `estado` FROM `Vehiculo` WHERE `Vehiculo`.`activo` = 1 AND `Vehiculo`.`fecha_venc_soat` is not nullunion allselect 'Vehiculo' AS `Vehiculo`,concat(`Vehiculo`.`placa`,' - Revisión Técnica') AS `CONCAT(placa, ' - Revisión Técnica')`,concat('Vehículo ',`Vehiculo`.`placa`,' - ',`Vehiculo`.`marca`,' ',`Vehiculo`.`modelo`) AS `CONCAT('Vehículo ', placa, ' - ', marca, ' ', modelo)`,`Vehiculo`.`fecha_venc_revision` AS `fecha_venc_revision`,to_days(`Vehiculo`.`fecha_venc_revision`) - to_days(curdate()) AS `DATEDIFF(fecha_venc_revision, CURDATE())`,case when `Vehiculo`.`fecha_venc_revision` < curdate() then 'VENCIDO' when to_days(`Vehiculo`.`fecha_venc_revision`) - to_days(curdate()) <= 7 then 'CRITICO' when to_days(`Vehiculo`.`fecha_venc_revision`) - to_days(curdate()) <= 30 then 'ADVERTENCIA' else 'OK' end AS `Name_exp_6` from `Vehiculo` where `Vehiculo`.`activo` = 1 and `Vehiculo`.`fecha_venc_revision` is not null union all select 'ContratoServicio' AS `ContratoServicio`,concat('Contrato #',`ContratoServicio`.`id_contrato`) AS `CONCAT('Contrato #', id_contrato)`,(select `Sede`.`nombre_comercial` from `Sede` where `Sede`.`id_sede` = `ContratoServicio`.`id_sede`) AS `Name_exp_3`,`ContratoServicio`.`fecha_fin` AS `fecha_fin`,to_days(`ContratoServicio`.`fecha_fin`) - to_days(curdate()) AS `DATEDIFF(fecha_fin, CURDATE())`,case when `ContratoServicio`.`fecha_fin` < curdate() then 'VENCIDO' when to_days(`ContratoServicio`.`fecha_fin`) - to_days(curdate()) <= 15 then 'CRITICO' when to_days(`ContratoServicio`.`fecha_fin`) - to_days(curdate()) <= 30 then 'ADVERTENCIA' else 'OK' end AS `Name_exp_6` from `ContratoServicio` where `ContratoServicio`.`activo` = 1 and `ContratoServicio`.`fecha_fin` is not null union all select 'Empleado' AS `Empleado`,concat(`Empleado`.`nombres`,' ',`Empleado`.`apellidos`,' - Licencia') AS `CONCAT(nombres, ' ', apellidos, ' - Licencia')`,concat('Licencia ',`Empleado`.`categoria_licencia`,': ',`Empleado`.`licencia_conducir`) AS `CONCAT('Licencia ', categoria_licencia, ': ', licencia_conducir)`,`Empleado`.`fecha_venc_licencia` AS `fecha_venc_licencia`,to_days(`Empleado`.`fecha_venc_licencia`) - to_days(curdate()) AS `DATEDIFF(fecha_venc_licencia, CURDATE())`,case when `Empleado`.`fecha_venc_licencia` < curdate() then 'VENCIDO' when to_days(`Empleado`.`fecha_venc_licencia`) - to_days(curdate()) <= 15 then 'CRITICO' when to_days(`Empleado`.`fecha_venc_licencia`) - to_days(curdate()) <= 30 then 'ADVERTENCIA' else 'OK' end AS `Name_exp_6` from `Empleado` where `Empleado`.`activo` = 1 and `Empleado`.`fecha_venc_licencia` is not null union all select 'ContratoLaboral' AS `ContratoLaboral`,concat('Contrato Laboral #',`ContratoLaboral`.`id_contrato_laboral`) AS `CONCAT('Contrato Laboral #', id_contrato_laboral)`,(select concat(`Empleado`.`nombres`,' ',`Empleado`.`apellidos`) from `Empleado` where `Empleado`.`id_empleado` = `ContratoLaboral`.`id_empleado`) AS `Name_exp_3`,`ContratoLaboral`.`fecha_fin` AS `fecha_fin`,to_days(`ContratoLaboral`.`fecha_fin`) - to_days(curdate()) AS `DATEDIFF(fecha_fin, CURDATE())`,case when `ContratoLaboral`.`fecha_fin` < curdate() then 'VENCIDO' when to_days(`ContratoLaboral`.`fecha_fin`) - to_days(curdate()) <= 15 then 'CRITICO' when to_days(`ContratoLaboral`.`fecha_fin`) - to_days(curdate()) <= 30 then 'ADVERTENCIA' else 'OK' end AS `Name_exp_6` from `ContratoLaboral` where `ContratoLaboral`.`activo` = 1 and `ContratoLaboral`.`fecha_fin` is not null  ;

-- --------------------------------------------------------

--
-- Structure for view `vw_ServiciosCompleto`
--
DROP TABLE IF EXISTS `vw_ServiciosCompleto`;

CREATE ALGORITHM=UNDEFINED DEFINER=`u511863531_Sebastian`@`127.0.0.1` SQL SECURITY DEFINER VIEW `vw_ServiciosCompleto`  AS SELECT `s`.`id_servicio` AS `id_servicio`, `s`.`mes_servicio` AS `mes_servicio`, `s`.`fecha_ejecucion` AS `fecha_ejecucion`, `s`.`estado` AS `estado`, `se`.`nombre_comercial` AS `sede_nombre`, `se`.`direccion` AS `sede_direccion`, `e`.`razon_social` AS `empresa_razon_social`, `e`.`ruc` AS `empresa_ruc`, `c`.`nombre` AS `cliente_nombre`, `p`.`nombre_comercial` AS `planta_nombre`, `r`.`codigo_ruta` AS `codigo_ruta`, `v`.`placa` AS `vehiculo_placa`, `m`.`peso_kg` AS `peso_kg`, `m`.`tipo_residuo` AS `tipo_residuo`, `f`.`numero_factura` AS `numero_factura`, `s`.`estado_pago` AS `estado_pago`, `s`.`residuo` AS `residuo`, `s`.`observaciones` AS `observaciones` FROM ((((((((`Servicio` `s` join `Sede` `se` on(`s`.`id_sede` = `se`.`id_sede`)) join `Empresa` `e` on(`se`.`id_empresa` = `e`.`id_empresa`)) join `Cliente` `c` on(`e`.`id_cliente` = `c`.`id_cliente`)) join `Planta` `p` on(`s`.`id_planta` = `p`.`id_planta`)) left join `Ruta` `r` on(`s`.`id_ruta` = `r`.`id_ruta`)) left join `Vehiculo` `v` on(`r`.`id_vehiculo` = `v`.`id_vehiculo`)) left join `Manifiesto` `m` on(`s`.`id_servicio` = `m`.`id_servicio`)) left join `Factura` `f` on(`s`.`id_servicio` = `f`.`id_servicio`)) ;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `AuditLog`
--
ALTER TABLE `AuditLog`
  ADD CONSTRAINT `AuditLog_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `Usuario` (`id_usuario`);

--
-- Constraints for table `ContratoLaboral`
--
ALTER TABLE `ContratoLaboral`
  ADD CONSTRAINT `ContratoLaboral_ibfk_1` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`);

--
-- Constraints for table `ContratoServicio`
--
ALTER TABLE `ContratoServicio`
  ADD CONSTRAINT `ContratoServicio_ibfk_1` FOREIGN KEY (`id_sede`) REFERENCES `Sede` (`id_sede`);

--
-- Constraints for table `Egreso`
--
ALTER TABLE `Egreso`
  ADD CONSTRAINT `Egreso_ibfk_1` FOREIGN KEY (`id_ruta`) REFERENCES `Ruta` (`id_ruta`) ON DELETE SET NULL,
  ADD CONSTRAINT `Egreso_ibfk_2` FOREIGN KEY (`id_vehiculo`) REFERENCES `Vehiculo` (`id_vehiculo`) ON DELETE SET NULL,
  ADD CONSTRAINT `Egreso_ibfk_3` FOREIGN KEY (`id_usuario`) REFERENCES `Usuario` (`id_usuario`);

--
-- Constraints for table `Empresa`
--
ALTER TABLE `Empresa`
  ADD CONSTRAINT `Empresa_ibfk_1` FOREIGN KEY (`id_cliente`) REFERENCES `Cliente` (`id_cliente`);

--
-- Constraints for table `Factura`
--
ALTER TABLE `Factura`
  ADD CONSTRAINT `Factura_ibfk_1` FOREIGN KEY (`id_servicio`) REFERENCES `Servicio` (`id_servicio`) ON DELETE CASCADE;

--
-- Constraints for table `FirmaDigital`
--
ALTER TABLE `FirmaDigital`
  ADD CONSTRAINT `FirmaDigital_ibfk_1` FOREIGN KEY (`id_proceso`) REFERENCES `ProcesoAlta` (`id_proceso`);

--
-- Constraints for table `GestionCobranza`
--
ALTER TABLE `GestionCobranza`
  ADD CONSTRAINT `GestionCobranza_ibfk_1` FOREIGN KEY (`id_servicio`) REFERENCES `Servicio` (`id_servicio`) ON DELETE CASCADE,
  ADD CONSTRAINT `GestionCobranza_ibfk_2` FOREIGN KEY (`id_sede`) REFERENCES `Sede` (`id_sede`) ON DELETE CASCADE;

--
-- Constraints for table `Guia`
--
ALTER TABLE `Guia`
  ADD CONSTRAINT `Guia_ibfk_1` FOREIGN KEY (`id_servicio`) REFERENCES `Servicio` (`id_servicio`);

--
-- Constraints for table `IngresoNuevoCliente`
--
ALTER TABLE `IngresoNuevoCliente`
  ADD CONSTRAINT `IngresoNuevoCliente_ibfk_1` FOREIGN KEY (`id_contrato`) REFERENCES `ContratoServicio` (`id_contrato`) ON DELETE CASCADE,
  ADD CONSTRAINT `IngresoNuevoCliente_ibfk_2` FOREIGN KEY (`id_sede`) REFERENCES `Sede` (`id_sede`) ON DELETE CASCADE;

--
-- Constraints for table `Manifiesto`
--
ALTER TABLE `Manifiesto`
  ADD CONSTRAINT `Manifiesto_ibfk_1` FOREIGN KEY (`id_servicio`) REFERENCES `Servicio` (`id_servicio`);

--
-- Constraints for table `Prospecto`
--
ALTER TABLE `Prospecto`
  ADD CONSTRAINT `Prospecto_ibfk_1` FOREIGN KEY (`id_usuario_asignado`) REFERENCES `Usuario` (`id_usuario`);

--
-- Constraints for table `Ruta`
--
ALTER TABLE `Ruta`
  ADD CONSTRAINT `Ruta_ibfk_1` FOREIGN KEY (`id_vehiculo`) REFERENCES `Vehiculo` (`id_vehiculo`),
  ADD CONSTRAINT `Ruta_ibfk_2` FOREIGN KEY (`id_chofer`) REFERENCES `Empleado` (`id_empleado`),
  ADD CONSTRAINT `Ruta_ibfk_3` FOREIGN KEY (`id_ayudante`) REFERENCES `Empleado` (`id_empleado`);

--
-- Constraints for table `Sede`
--
ALTER TABLE `Sede`
  ADD CONSTRAINT `Sede_ibfk_1` FOREIGN KEY (`id_empresa`) REFERENCES `Empresa` (`id_empresa`);

--
-- Constraints for table `Servicio`
--
ALTER TABLE `Servicio`
  ADD CONSTRAINT `Servicio_ibfk_1` FOREIGN KEY (`id_sede`) REFERENCES `Sede` (`id_sede`),
  ADD CONSTRAINT `Servicio_ibfk_2` FOREIGN KEY (`id_ruta`) REFERENCES `Ruta` (`id_ruta`),
  ADD CONSTRAINT `Servicio_ibfk_3` FOREIGN KEY (`id_planta`) REFERENCES `Planta` (`id_planta`);

--
-- Constraints for table `ServicioEmpleado`
--
ALTER TABLE `ServicioEmpleado`
  ADD CONSTRAINT `ServicioEmpleado_ibfk_1` FOREIGN KEY (`id_servicio`) REFERENCES `Servicio` (`id_servicio`),
  ADD CONSTRAINT `ServicioEmpleado_ibfk_2` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`);

--
-- Constraints for table `UsuarioPermiso`
--
ALTER TABLE `UsuarioPermiso`
  ADD CONSTRAINT `UsuarioPermiso_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `Usuario` (`id_usuario`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
