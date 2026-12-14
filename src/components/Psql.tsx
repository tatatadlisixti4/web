export default function Psql() {
	return (
		<div className="flex flex-col text-gray-200 text-sm font-powershell">
			<div>PS C:\Users\thadl{">"}
				<span className="text-amber-100">  psql <span className="text-gray-400">--version</span></span>
			</div>
			<div>psql (PostgreSQL) 19.0</div>
			<div>PS C:\Users\thadl{">"}
				<span className="text-amber-100">  psql <span className="text-gray-400">-U</span> thadli <span className="text-gray-400">-d</span> proyectos</span>
			</div>
			<div>Contraseña para usuario thadli:</div>
			<br></br>
			<div>psql (19.0)</div>
			<div>ADVERTENCIA: El código de página de la consola (850) difiere del código</div>
			<div>            de página de Windows (1252).</div>
			<div>            Los caracteres de 8 bits pueden funcionar incorrectamente.</div>
			<div>            Vea la página de referencia de psql «Notes for Windows users»</div>
			<div>            para obtener más detalles.</div>
			<div>Digite «help» para obtener ayuda.</div>
			<br></br>

			<div>proyectos={">"} SELECT descripcion FROM proyectos WHERE p.nombre = `Plataforma de Logística Inversa y Control Operacional`;</div>
			<div>descripcion</div>
			<div>-------------------------------------------------------------------------------------------------------------</div>
			<div className="pl-1">Plataforma modular en Python y Playwright sobre WMS GetPoint ATC. Automatiza consultas de saldos por</div>
			<div className="pl-1">ubicación, reubicaciones por artículo y el ciclo completo de devoluciones: aprobación de RDM desde SDR,</div>
			<div className="pl-1">recepción automática código a código con cuadratura en cero contra auditoría y aprobación final.</div>
			<div className="pl-1">Incluye una estación de auditoría por escaneo EAN y lote, cruzada contra el maestro del WMS para</div>
			<div className="pl-1">resolver código, vencimiento, clasificación de riesgo y marca de merma.</div>
			<div className="pl-1">Genera etiquetas Zebra ZPL con DataMatrix (EAN, lote y vencimiento) a partir de los HU/LPN del WMS, y</div>
			<div className="pl-1">agiliza las solicitudes de notas de crédito extrayendo datos del portal de facturación y llenando</div>
			<div className="pl-1">formularios de Microsoft.</div>
			<div className="pl-1">Stack: Python, Playwright, ZPL, DataMatrix, HU / LPN</div>
			<div>(1 fila)</div>
			<br></br>

			<div>proyectos={">"} SELECT descripcion FROM proyectos WHERE p.nombre = `Ecosistema ETL y Analítica de Logística Inversa e Inventario`;</div>
			<div>descripcion</div>
			<div>-------------------------------------------------------------------------------------------------------------</div>
			<div className="pl-1">Pipeline de ingesta que extrae datos desde WMS GetPoint ATC (RDM, detalle de RDM y saldos), Prisma /</div>
			<div className="pl-1">Web Krunch, el portal de facturación y hojas colaborativas de notas de crédito.</div>
			<div className="pl-1">Cruces relacionales en Power Query que valorizan las unidades recepcionadas según canal: el detalle de</div>
			<div className="pl-1">RDM contra vouchers DJSAL (tiendas DBS) y contra facturas (terceros y canal profesional).</div>
			<div className="pl-1">Dashboard de 6 vistas en Power BI: gestión de RDM y SLA, composición y riesgo de devoluciones</div>
			<div className="pl-1">(inocuos, inflamables, etc.), auditoría de merma bruta y neta por tienda, y 2 vistas de auditoría de</div>
			<div className="pl-1">existencias sobre la jerarquía Bodega, Zona, Ubicación y Estado, con filtros por SKU, HU y LPN.</div>
			<div className="pl-1">Stack: Python, Playwright, Power Query, Power BI, Oracle</div>
			<br></br>

			<div>proyectos={">"} SELECT descripcion FROM proyectos WHERE p.nombre = `Plataforma ETL de Inventario para Tiendas`;</div>
			<div>descripcion</div>
			<div>-------------------------------------------------------------------------------------------------------------</div>
			<div className="pl-1">Plataforma ETL que automatiza la extracción completa de más de 500k registros de ajustes de inventario</div>
			<div className="pl-1">de tiendas (MERSAL, MERTRA, AJUENT, etc.) y vouchers (DJSAL, DJENT, etc.) para control de existencias y</div>
			<div className="pl-1">auditoría.</div>
			<div className="pl-1">Tableros de KPIs con evolución semanal y mensual segmentada por tienda, SKU y montos financieros, con</div>
			<div className="pl-1">vistas de top records para priorizar la investigación de quiebres y diferencias de inventario.</div>
			<div className="pl-1">Stack: Python, Playwright, Pandas, Power BI</div>
			<div>(1 fila)</div>
			<br></br>

			<div>proyectos={">"} SELECT descripcion FROM proyectos WHERE p.nombre = `Sistema de Gestión de Devoluciones E-commerce`;</div>
			<div>descripcion</div>
			<div>-------------------------------------------------------------------------------------------------------------</div>
			<div className="pl-1">Plataforma en Python que cubre entregas, bultos, auditorías, clasificación de productos y trazabilidad</div>
			<div className="pl-1">operacional del flujo de devoluciones e-commerce.</div>
			<div className="pl-1">Automatiza la navegación en ADR, individual y masiva, para extraer datos de pedidos devueltos que no</div>
			<div className="pl-1">tienen exportación nativa, y ejecuta en lote, sobre un DataFrame de múltiples pedidos, el cambio de</div>
			<div className="pl-1">estado y la extracción del detalle de cada uno.</div>
			<div className="pl-1">Genera además los rótulos logísticos en formato ZPL para el flujo de devoluciones.</div>
			<div className="pl-1">Stack: Python, Playwright, Pandas, ZPL</div>
			<div>(1 fila)</div>
			<br></br>

			<div>proyectos={">"} SELECT descripcion FROM proyectos WHERE p.nombre = `Generador de Etiquetas Logísticas para Marketing`;</div>
			<div>descripcion</div>
			<div>-------------------------------------------------------------------------------------------------------------</div>
			<div className="pl-1">Pipeline ETL que ingesta solicitudes brutas desde Excel de terceros (Preunic, Salcobrand, MCO, entre</div>
			<div className="pl-1">otros), ejecuta agrupaciones y cruces de datos y consolida un dataframe donde cada fila genera</div>
			<div className="pl-1">dinámicamente un rótulo ZPL.</div>
			<div className="pl-1">Reemplaza el flujo manual de crear una diapositiva de PowerPoint por cada rótulo con la generación en</div>
			<div className="pl-1">lote de ZPL puro, listo para imprimir directamente en impresoras Zebra.</div>
			<div className="pl-1">Stack: Python, Pandas, OpenPyXL, ZPL</div>
			<div>(1 fila)</div>
			<br></br>
			

			<div>proyectos={">"} \q</div>
			<div className="flex gap-2">
				<div>PS C:\Users\thadl{">"}</div>
				<input className="focus:outline-none text-gray-200 flex-1"></input>
			</div>
			
		</div>
	)
}
