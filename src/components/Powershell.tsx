import { filas_2 } from "../data/filas"
import TerminalGrid from "./TerminalGrid"

export default function Powershell() {
	return (
		<div className="text-gray-200 text-xs sm:text-sm font-powershell">
			<div>PowerShell 7.7.0</div>
			<div className="whitespace-pre">PS C:\Users\thadl{">"} <span className="text-amber-100">sl <span className="text-gray-200">.\Desktop\ ;</span> gci</span></div>
			<br />
			<div className="pl-4 sm:pl-8">Directorio: C:\Users\thadl\Desktop</div>

			{/* Tabla: sin wrap, con scroll horizontal propio si no cabe */}
			<div className="whitespace-pre">
				<TerminalGrid filas={filas_2} />
			</div>

			<div className="whitespace-pre">PS C:\Users\thadl{">"} <span className="text-amber-100">gc <span className="text-gray-200">.\Saludo.txt</span></span></div>
			<br />
			<div>Hello, friend.</div>
			<br />

			<div className="break-words">PS C:\Users\thadl\Desktop{">"} <span className="text-amber-100">gc <span className="text-gray-200">"CV Thadli Guerra.txt"</span></span></div>
			<br />

			<div>THADLI FANGUI GUERRA IBARRA</div>
			<div>Ingeniero Civil Informático | Ingeniería de Datos y Automatización</div>
			<div>Santiago, Región Metropolitana</div>
			<div className="break-words">tg.ibarra64@gmail.com | linkedin.com/in/thadliguerra</div>
			<br />

			<div>PERFIL PROFESIONAL</div>
			<div className="pl-4 sm:pl-8">
				Especializado en desarrollo en Python, automatización de procesos e ingeniería de datos. Diseño soluciones modulares y flujos ETL que integran sistemas WMS, trazabilidad logística y tableros en Power BI, combinando formación técnica con conocimiento directo de la operación en centros de distribución.
			</div>
			<br />

			<div>COMPETENCIAS TÉCNICAS</div>
			<div className="pl-4 sm:pl-8">Desarrollo: Python, TypeScript / Node.js, Git, Linux, Playwright</div>
			<div className="pl-4 sm:pl-8">Datos y BI: SQL, ETL, Pandas, Power BI, Power Query, Modelado Relacional</div>
			<div className="pl-4 sm:pl-8">WMS: GetPoint ATC, Oracle, Zebra ZPL, DataMatrix, HU / LPN</div>
			<div className="pl-4 sm:pl-8">Operaciones: Logística Inversa, Control de Inventario, SLA</div>
			<br />

			<div>EXPERIENCIA PROFESIONAL</div>
			<div className="pl-4 sm:pl-8">Empresas DBS | Ingeniero de Software y Automatización | Julio 2025 - Actualidad</div>
			<div className="pl-4 sm:pl-8">- Plataforma modular de logística inversa sobre WMS, con auditoría por escaneo y etiquetas ZPL.</div>
			<div className="pl-4 sm:pl-8">- Pipelines ETL multi-fuente y dashboard de 6 vistas en Power BI (SLA, merma, riesgo, saldos).</div>
			<div className="pl-4 sm:pl-8">- Extracción masiva de más de 500k registros de ajustes de inventario de tiendas.</div>
			<div className="pl-4 sm:pl-8">- Gestión de devoluciones e-commerce y generación de etiquetas ZPL en lote para marketing.</div>
			<br />

			<div>PRÁCTICA PROFESIONAL</div>
			<div className="pl-4 sm:pl-8">Universidad Católica del Maule | Machine Learning | 2024</div>
			<div className="pl-4 sm:pl-8">
				Despliegue de modelos de visión computacional en NVIDIA Jetson y Raspberry Pi con Python, TensorFlow, ONNX y TensorRT.
			</div>
			<br />

			<div>EDUCACIÓN</div>
			<div className="pl-4 sm:pl-8">Ingeniería Civil Informática | Universidad Católica del Maule | 2019 - 2024</div>
			<div className="pl-4 sm:pl-8">Tesis: Optimización de Modelos CNN para Inferencia en Dispositivos Embebidos</div>
			<br />

			<div className="flex gap-1">
				<div className="shrink-0 whitespace-pre">PS C:\Users\thadl\Desktop{">"}</div>
				<input className="min-w-0 bg-transparent focus:outline-none flex-1" type="text" />
			</div>
		</div>
	)
}