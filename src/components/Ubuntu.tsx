import TerminalGridUbuntu from "./TerminalGridUbuntu";
import { filas_3 } from "../data/filas";

export default function Ubuntu() {
	return (
		<div className="flex flex-col text-gray-200 text-sm font-powershell">
			<div className="text-emerald-500">
				thadli@ubuntu
				<span className="text-gray-200">:</span>
				<span className="text-blue-600">~</span>
				<span className="text-gray-200">{"$"}</span> 
				<span className="text-gray-200"> ls -la</span>
			</div>
			<TerminalGridUbuntu filas={filas_3} total={36} />
			<div className="text-emerald-500">
				thadli@ubuntu
				<span className="text-gray-200">:</span>
				<span className="text-blue-600">~</span>
				<span className="text-gray-200">{"$"}</span> 
				<span className="text-gray-200"> cd Desktop/ ; ls P*</span>
			</div>
			<div>Proyectos.txt</div>
			<div className="text-emerald-500">
				thadli@ubuntu
				<span className="text-gray-200">:</span>
				<span className="text-blue-600">~</span>
				<span className="text-gray-200">{"$"}</span> 
				<span className="text-gray-200"> cat Proyectos.txt</span>
			</div>
			
			<br></br>
			<div>Proyectos desarrollados</div>
			<br></br>

			<div>[1] Plataforma de Logística Inversa y Control Operacional</div>
			<div className="pl-8">Plataforma modular en Python y Playwright sobre un WMS. Automatiza consultas de saldos,</div>
			<div className="pl-8">reubicaciones y el ciclo completo de devoluciones, con recepción código a código y cuadratura en cero.</div>
			<div className="pl-8">Incluye una estación de auditoría por escaneo EAN y lote, y etiquetas Zebra ZPL con DataMatrix.</div>
			<div className="pl-8">Stack: Python, Playwright, ZPL, DataMatrix</div>
			<br></br>

			<div>[2] Ecosistema ETL y Analítica de Logística Inversa e Inventario</div>
			<div className="pl-8">Pipelines que consolidan datos de WMS, sistemas de tienda y portal de facturación (con parseo de XML).</div>
			<div className="pl-8">Cruces relacionales en Power Query para valorizar devoluciones por canal.</div>
			<div className="pl-8">Dashboard de 6 vistas en Power BI: SLA, merma bruta/neta, riesgo de devoluciones y control de saldos.</div>
			<div className="pl-8">Stack: Python, Playwright, Power Query, Power BI</div>
			<br></br>

			<div>[3] Plataforma ETL de Inventario para Tiendas</div>
			<div className="pl-8">Extracción masiva de más de 500k registros de ajustes de inventario y vouchers para control y auditoría.</div>
			<div className="pl-8">Tableros de KPIs con evolución semanal y mensual por tienda, SKU y monto, para priorizar quiebres.</div>
			<div className="pl-8">Stack: Python, Playwright, Pandas, Power BI</div>
			<br></br>

			<div>[4] Sistema de Gestión de Devoluciones E-commerce</div>
			<div className="pl-8">Plataforma en Python para trazabilidad de bultos, auditorías y clasificación de productos.</div>
			<div className="pl-8">Automatización individual y por lote para cambiar estados, extraer detalles y generar rótulos ZPL.</div>
			<div className="pl-8">Stack: Python, Playwright, Pandas, ZPL</div>
			<br></br>

			<div>[5] Generador de Etiquetas Logísticas para Marketing</div>
			<div className="pl-8">ETL que lee planillas de pedidos en Excel, agrupa y cruza datos, y genera ZPL nativo en lote</div>
			<div className="pl-8">para imprimir directo en Zebra. Reemplaza el armado manual en PowerPoint, diapositiva por diapositiva.</div>
			<div className="pl-8">Stack: Python, Pandas, OpenPyXL, ZPL</div>
			<br></br>

			<div>[+] Tesis: Optimización de Modelos CNN para Inferencia en Dispositivos Embebidos</div>
			<div className="pl-8">Pruning, batch normalization y conversión de modelos para inferencia acelerada.</div>
			<div className="pl-8">Stack: Python, TensorFlow, ONNX, TensorRT, NVIDIA Jetson</div>
			<br></br>



			<div className="text-emerald-500 flex gap-2">
				<div className="">
					thadli@ubuntu
					<span className="text-gray-200">:</span>
					<span className="text-blue-600">~</span>
					<span className="text-gray-200">{"$"}</span> 

				</div>
				<input className="focus:outline-none text-gray-200 flex-1"></input>
			</div>


		</div>
	)
}
