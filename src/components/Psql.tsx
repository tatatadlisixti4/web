export default function Psql() {
	return (
		<div className="flex flex-col text-gray-200 text-xs sm:text-sm font-powershell">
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
			<div className="pl-1">
				<span className="lg:block">Plataforma modular en Python y Playwright sobre WMS GetPoint ATC. Automatiza consultas de saldos por </span>
				<span className="lg:block">ubicación, reubicaciones por artículo y el ciclo completo de devoluciones: aprobación de RDM desde SDR, </span>
				<span className="lg:block">recepción automática código a código con cuadratura en cero contra auditoría y aprobación final. </span>
				<span className="lg:block">Incluye una estación de auditoría por escaneo EAN y lote, cruzada contra el maestro del WMS para </span>
				<span className="lg:block">resolver código, vencimiento, clasificación de riesgo y marca de merma. </span>
				<span className="lg:block">Genera etiquetas Zebra ZPL con DataMatrix (EAN, lote y vencimiento) a partir de los HU/LPN del WMS, y </span>
				<span className="lg:block">agiliza las solicitudes de notas de crédito extrayendo datos del portal de facturación y llenando </span>
				<span className="lg:block">formularios de Microsoft.</span>
			</div>
			<div className="pl-1">Stack: Python, Playwright, ZPL, DataMatrix, HU / LPN</div>
			<div>(1 fila)</div>
			<br></br>

			<div>proyectos={">"} SELECT descripcion FROM proyectos WHERE p.nombre = `Ecosistema ETL y Analítica de Logística Inversa e Inventario`;</div>
			<div>descripcion</div>
			<div>-------------------------------------------------------------------------------------------------------------</div>
			<div className="pl-1">
				<span className="lg:block">Pipeline de ingesta que extrae datos desde WMS GetPoint ATC (RDM, detalle de RDM y saldos), Prisma / </span>
				<span className="lg:block">Web Krunch, el portal de facturación y hojas colaborativas de notas de crédito. </span>
				<span className="lg:block">Cruces relacionales en Power Query que valorizan las unidades recepcionadas según canal: el detalle de </span>
				<span className="lg:block">RDM contra vouchers DJSAL (tiendas DBS) y contra facturas (terceros y canal profesional). </span>
				<span className="lg:block">Dashboard de 6 vistas en Power BI: gestión de RDM y SLA, composición y riesgo de devoluciones </span>
				<span className="lg:block">(inocuos, inflamables, etc.), auditoría de merma bruta y neta por tienda, y 2 vistas de auditoría de </span>
				<span className="lg:block">existencias sobre la jerarquía Bodega, Zona, Ubicación y Estado, con filtros por SKU, HU y LPN.</span>
			</div>
			<div className="pl-1">Stack: Python, Playwright, Power Query, Power BI, Oracle</div>
			<br></br>

			<div>proyectos={">"} SELECT descripcion FROM proyectos WHERE p.nombre = `Plataforma ETL de Inventario para Tiendas`;</div>
			<div>descripcion</div>
			<div>-------------------------------------------------------------------------------------------------------------</div>
			<div className="pl-1">
				<span className="lg:block">Plataforma ETL que automatiza la extracción completa de más de 500k registros de ajustes de inventario </span>
				<span className="lg:block">de tiendas (MERSAL, MERTRA, AJUENT, etc.) y vouchers (DJSAL, DJENT, etc.) para control de existencias y </span>
				<span className="lg:block">auditoría. </span>
				<span className="lg:block">Tableros de KPIs con evolución semanal y mensual segmentada por tienda, SKU y montos financieros, con </span>
				<span className="lg:block">vistas de top records para priorizar la investigación de quiebres y diferencias de inventario.</span>
			</div>
			<div className="pl-1">Stack: Python, Playwright, Pandas, Power BI</div>
			<div>(1 fila)</div>
			<br></br>

			<div>proyectos={">"} SELECT descripcion FROM proyectos WHERE p.nombre = `Sistema de Gestión de Devoluciones E-commerce`;</div>
			<div>descripcion</div>
			<div>-------------------------------------------------------------------------------------------------------------</div>
			<div className="pl-1">
				<span className="lg:block">Plataforma en Python que cubre entregas, bultos, auditorías, clasificación de productos y trazabilidad </span>
				<span className="lg:block">operacional del flujo de devoluciones e-commerce. </span>
				<span className="lg:block">Automatiza la navegación en ADR, individual y masiva, para extraer datos de pedidos devueltos que no </span>
				<span className="lg:block">tienen exportación nativa, y ejecuta en lote, sobre un DataFrame de múltiples pedidos, el cambio de </span>
				<span className="lg:block">estado y la extracción del detalle de cada uno. </span>
				<span className="lg:block">Genera además los rótulos logísticos en formato ZPL para el flujo de devoluciones.</span>
			</div>
			<div className="pl-1">Stack: Python, Playwright, Pandas, ZPL</div>
			<div>(1 fila)</div>
			<br></br>

			<div>proyectos={">"} SELECT descripcion FROM proyectos WHERE p.nombre = `Generador de Etiquetas Logísticas para Marketing`;</div>
			<div>descripcion</div>
			<div>-------------------------------------------------------------------------------------------------------------</div>
			<div className="pl-1">
				<span className="lg:block">Pipeline ETL que ingesta solicitudes brutas desde Excel de terceros (Preunic, Salcobrand, MCO, entre </span>
				<span className="lg:block">otros), ejecuta agrupaciones y cruces de datos y consolida un dataframe donde cada fila genera </span>
				<span className="lg:block">dinámicamente un rótulo ZPL. </span>
				<span className="lg:block">Reemplaza el flujo manual de crear una diapositiva de PowerPoint por cada rótulo con la generación en </span>
				<span className="lg:block">lote de ZPL puro, listo para imprimir directamente en impresoras Zebra.</span>
			</div>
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