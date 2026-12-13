import { Fragment } from "react"
import type { FilaType } from "../types"

type TerminalGridProps = {
	filas: FilaType[]
}

export default function TerminalGrid({ filas }: TerminalGridProps) {
	return (
		<>
			<br></br>
			<div className="grid grid-cols-[6ch_13ch_6ch_8ch_1fr] gap-x-4">
				<div>Mode</div>
				<div className="text-right">LastWriteTime</div>
				<div></div>
				<div className="text-right">Length</div>
				<div className="">Name</div>

				<div className="">----</div>
				<div className=" text-right">-------------</div>
				<div></div>
				<div className=" text-right">------</div>
				<div className="">----</div>

				{filas.map(fila => (
					<Fragment
						key={fila.name}
					>
						<div>{fila.mode}</div>
						<div className="text-right">{fila.fecha}</div>
						<div className="text-right">{fila.hora}</div>
						<div className="text-right">{fila.length}</div>
						<div>
							<span className={fila.dir ? "bg-blue-700 text-white" : ""}>{fila.name}</span>
						</div>
					</Fragment>
				))}
			</div>
			<br></br>

		</>
	)
}
