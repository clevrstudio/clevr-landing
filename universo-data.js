window.CLEVR_UNIVERSE_DATA = [
 {id:'calidad',name:'Calidad',short:'Calidad',dur:46,
  desc:'Revisión técnica de informes, resultados y documentación. La IA identifica observaciones y el equipo profesional mantiene la decisión final.',
  mods:[
   ['Revisión de informes de calidad','Contrasta informes de ensayo con planes, instructivos y criterios técnicos. Entrega hallazgos trazables para el equipo de calidad.','Aplicado'],
   ['Verificación de parámetros y unidades','Revisa coherencia entre muestras, métodos, resultados, unidades y tolerancias definidas para cada ensayo.','Aplicado'],
   ['Contraste con protocolos y normas','Aplica criterios definidos por el equipo técnico y documentación de referencia, incluidos protocolos de calidad y laboratorio.','Aplicado'],
   ['Comparación con datos brutos','Digitaliza registros manuscritos o planillas y los contrasta con los datos declarados en el informe.','Aplicado'],
   ['Trazabilidad de observaciones','Vincula cada hallazgo con su muestra, método, documento y versión para que el equipo pueda revisarlo.','Aplicado'],
   ['Bibliografía toxicológica','Organiza fuentes por sustancia y prepara antecedentes para el análisis toxicológico y la revisión profesional.','Aplicado'],
   ['Revisión documental regulatoria','Centraliza solicitudes, antecedentes y normativa para revisar informes y documentación técnica.','Desarrollo']
  ]},
 {id:'compras',name:'Compras',short:'Compras',dur:48,
  desc:'Órdenes, cotizaciones, catálogos y respaldos conectados. Menos digitación entre el correo, los portales y el ERP.',
  mods:[
   ['Lectura de órdenes de compra','Extrae cabecera, productos, cantidades y precios desde órdenes recibidas por correo o PDF.','En implementación'],
   ['Órdenes desde Mercado Público','Integra las órdenes de compra del canal público con el flujo de validación y preparación para el ERP.','En implementación'],
   ['Captura desde portales de clientes','Reúne las órdenes nuevas desde distintos portales para trabajar con un solo flujo operativo.','En implementación'],
   ['Homologación de códigos y SKU','Relaciona códigos y descripciones de las órdenes con los productos del catálogo de la empresa.','En implementación'],
   ['Validación contra cotizaciones','Contrasta productos, precios y condiciones con la cotización antes de preparar la orden.','En implementación'],
   ['Ingreso preparado para el ERP','Deja la orden estructurada para revisión y aprobación, con avisos cuando un dato no coincide.','En implementación']
  ]},
 {id:'ventas',name:'Ventas',short:'Ventas',dur:52,
  desc:'Portales comerciales, cotizaciones y atención conectados a los datos de la empresa. Del primer contacto al pedido.',
  mods:[
   ['Portal B2B de catálogo','Catálogo, disponibilidad y listas de precios vinculados al ERP para que los clientes se atiendan desde el portal.','Aplicado'],
   ['Cotizaciones y pedidos en línea','Permite preparar cotizaciones, cargar listas de productos y enviar pedidos sin volver a digitar la información.','Aplicado'],
   ['Asistente de productos y stock','Responde consultas sobre códigos, modelos, compatibilidad, existencias y precios con la información habilitada.','Aplicado'],
   ['Captura multicanal de prospectos','Centraliza consultas por contacto, canal e interés para que el equipo comercial trabaje con información ordenada.','Desarrollo'],
   ['Seguimiento y precalificación','Organiza responsables, criterios de interés y próximos pasos para cada oportunidad comercial.','Desarrollo'],
   ['Gestión de ventas e inventario','Conecta clientes, ventas y existencias en una plataforma para que la operación comercial comparta los mismos datos.','Aplicado']
  ]},
 {id:'finanzas',name:'Finanzas',short:'Finanzas',dur:56,
  desc:'Cartolas, facturas, pagos y costos bajo control. Automatización que prepara los datos y deja las diferencias visibles.',
  mods:[
   ['Contabilización de cartolas','Lee movimientos bancarios y prepara su contabilización para revisión del contador.','Aplicado'],
   ['Cuadre contable de remesas','Cruza reportes de operación y remesas, identifica diferencias y prepara la carga al sistema contable.','Aplicado'],
   ['Validación de pagos a proveedores','Contrasta facturas, contratos y respaldos para detectar diferencias antes de aprobar un pago.','Aplicado'],
   ['Revisión y cruce de facturas','Compara los datos de las facturas con órdenes de compra y documentos asociados a la operación.','Aplicado'],
   ['Cobranza y conciliación','Ordena vencimientos y cruza facturas, movimientos bancarios y abonos para dar seguimiento a lo pendiente.','Desarrollo'],
   ['Costeo de producción','Calcula y consulta costos de producción, incluyendo operaciones con activos biológicos y acceso desde terreno.','Aplicado'],
   ['Gastos y márgenes por servicio','Desglosa ingresos, contratistas y costos por servicio para consultar rentabilidad y cierres de período.','Demo']
  ]},
 {id:'documentos',name:'Documentos',short:'Documentos',dur:50,
  desc:'Información que deja de estar dispersa en correos, PDF y planillas. Lectura, revisión y consultas con contexto.',
  mods:[
   ['Lectura inteligente de PDF','Extrae y estructura información de documentos para integrarla a un proceso de revisión o registro.','Aplicado'],
   ['OCR de registros manuscritos','Digitaliza información de registros escaneados o escritos a mano para contrastarla con otras fuentes.','Aplicado'],
   ['Revisión y preparación de contratos','Ayuda a revisar cláusulas y preparar borradores con los formatos y criterios del equipo profesional.','Aplicado'],
   ['Asistente legal y tributario','Consulta documentación y referencias legales o tributarias para apoyar la revisión del equipo especializado.','Aplicado'],
   ['Búsqueda bibliográfica e informes','Organiza fuentes, sintetiza antecedentes y prepara informes con referencias para validación profesional.','Aplicado'],
   ['Control de versiones y antecedentes','Mantiene relacionadas las versiones de un informe y sus documentos para revisar cambios y observaciones.','Desarrollo']
  ]},
 {id:'inversiones',name:'Inversiones',short:'Inversiones',dur:54,
  desc:'Fondos, cartolas, aportes y documentos relacionados. Información preparada para administrar y comunicar cada inversión.',
  mods:[
   ['Fichas de fondos de inversión','Reúne aportes, capital calls, distribuciones y fechas desde correos y documentos para consultar cada fondo.','Aplicado'],
   ['Control de cartolas de inversión','Procesa cartolas y organiza movimientos y posiciones para su contraste y seguimiento.','Desarrollo'],
   ['Consultas sobre la cartera','Permite preguntar por fondos y movimientos con respuestas sustentadas en los antecedentes disponibles.','Aplicado'],
   ['Portal de inversionistas','Presenta posiciones, movimientos, reportes y documentos por fondo y por inversionista.','Demo'],
   ['Capital calls y distribuciones','Organiza solicitudes de aporte, pagos y distribuciones con seguimiento por inversionista.','Demo'],
   ['NAV y aprobaciones de movimientos','Visualiza evolución de fondos y flujos de control antes de registrar movimientos que afecten las posiciones.','Demo']
  ]},
 {id:'operaciones',name:'Operaciones',short:'Operación',dur:44,
  desc:'Sistemas de trabajo completos: personas, recursos, documentos y decisiones conectados durante toda la operación.',
  mods:[
   ['Órdenes de trabajo y trazabilidad','Relaciona cotización, orden, ejecución, respaldos y facturación de cada servicio.','Demo'],
   ['Planificación y recursos en terreno','Coordina equipos, personas, fechas y ubicaciones para organizar la ejecución de servicios.','Demo'],
   ['Reservas y programación de transporte','Centraliza solicitudes y organiza vehículos, conductores y horarios en la planificación diaria.','Demo'],
   ['Sitios, equipos y mantenciones','Presenta la operación por sitio y equipo, con tareas, registros y mantenciones pendientes.','Demo'],
   ['Estados de pago y facturación','Prepara estados de pago con la información operativa y sigue su avance hasta la facturación.','Demo'],
   ['Mapas de operación y territorio','Visualiza áreas reglamentadas, ensayos, establecimientos y cartera en un mapa navegable.','Aplicado']
  ]},
 {id:'datos',name:'Datos y sistemas',short:'Datos y\nsistemas',dur:58,
  desc:'Los datos de la empresa conectados a tableros y asistentes. Integramos los sistemas que el equipo ya utiliza.',
  mods:[
   ['Integración con ERP y sistemas contables','Conecta catálogos, existencias, pedidos y cargas para evitar traspasos manuales entre plataformas.','Aplicado'],
   ['Dashboards de gestión','Reúne indicadores y registros de la operación en tableros con filtros y acceso al detalle.','Aplicado'],
   ['Agentes que consultan la operación','Permite consultar documentos y datos del sistema para localizar información y explicar resultados.','Aplicado'],
   ['Reportes ejecutivos automatizados','Prepara resúmenes y reportes con los datos del proceso para revisión del equipo responsable.','Aplicado'],
   ['Análisis de demanda y temporadas','Explora volumen de servicios, clientes, días y períodos para apoyar la planificación.','Demo']
  ]},
 {id:'personas',name:'Personas',short:'Personas',dur:46,
  desc:'Herramientas y aprendizaje para que el equipo pueda usar la IA en su trabajo real, con sus propios casos y documentos.',
  mods:[
   ['Talleres de IA por nivel','Capacitaciones prácticas para equipos que parten o que ya trabajan con herramientas de inteligencia artificial.','Aplicado'],
   ['Herramientas con documentos de la empresa','Talleres en los que cada participante prepara asistentes y espacios de trabajo con sus propios documentos.','Aplicado'],
   ['Capacitación por herramienta','Trabajo aplicado con Claude, Gemini, ChatGPT y Codex según las necesidades del equipo.','Aplicado'],
   ['Copiloto docente y materiales','Desarrollo de actividades, materiales y borradores de comunicación para revisión del docente.','Prototipo']
  ]}
];
