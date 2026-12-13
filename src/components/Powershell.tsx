import {filas_2} from "../data/filas"
import TerminalGrid from "./TerminalGrid"

export default function Powershell() {
	return (
		<div className="flex flex-col text-white text-sm font-powershell">
			<div>PowerShell 7.7.0</div>
			<div>PS C:\Users\thadl{">"} <span className="text-amber-100">sl <span className="text-white">.\Desktop\ ;</span> gci</span></div>
			<br></br>
			<div className="pl-8">Directorio: C:\Users\thadl\Desktop</div>
			<TerminalGrid 
				filas={filas_2}
			/>
			<div>PS C:\Users\thadl{">"} <span className="text-amber-100">gc <span className="text-white">.\Saludo.txt</span></span></div>
			<br></br>
			<div>Hello, friend.</div>
			<div>Me llamo Thadli Guerra y soy Ingeniero en Datos y Automatización. Tuve un romance con el desarrollo web el año pasado, que ahora estoy retomando para realizar esta web.</div>
			<div>Tengo experiencia en el diseño de pipelines ETL, automatización de procesos y analítica en Power BI, integrando sistemas WMS, facturación y trazabilidad logística en centros de distribución. </div>
			<div>Construyo soluciones en Python que reducen trabajo manual y entregan datos confiables para la toma de decisiones.</div>
			<br></br>
			<div className="flex gap-1">
				<div>PS C:\Users\thadl\Desktop{">"}</div>
				<input className="text-amber-100 focus:outline-none flex-1" type="text" />
			</div>
		</div>
	)
}
