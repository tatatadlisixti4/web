import { Fragment } from "react"
import type { FilaUbuntuType } from "../types"

type TerminalGridUbuntuProps = {
	filas: FilaUbuntuType[]
	total: number
}

export default function TerminalGridUbuntu({ filas, total }: TerminalGridUbuntuProps) {
	return (
		<>
			<div>total {total}</div>
			<div className="grid grid-cols-[10ch_auto_auto_auto_auto_auto_auto_auto_1fr] gap-x-[1ch] whitespace-nowrap">
				{filas.map(fila => (
					<Fragment key={fila.name}>
						<div>{fila.mode}</div>
						<div className="text-right">{fila.links}</div>
						<div>{fila.owner}</div>
						<div>{fila.group}</div>
						<div className="text-right">{fila.size}</div>
						<div>{fila.mes}</div>
						<div className="text-right">{fila.dia}</div>
						<div>{fila.hora}</div>
						<div className={fila.dir ? "font-bold text-blue-400" : ""}>{fila.name}</div>
					</Fragment>
				))}
			</div>
		</>
	)
}