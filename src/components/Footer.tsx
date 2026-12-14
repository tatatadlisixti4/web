import { useState } from "react"
import aplicaciones from "../data/aplicaciones"
import Aplicacion from "./Aplicacion"

export default function Footer() {
	const [appActiva, useAppActiva] = useState<string>(aplicaciones[2].titulo)
	// <div className="absolute text-white bottom-1 left-[20.83%] -translate-x-1/2 w-1 h-1 bg-zinc-400 rounded-full"></div>
	 
	return (
		<div className="
			h-11 bg-zinc-900 rounded-t-lg flex justify-center items-center px-2 shrink-0
			sm:h-12
		">
			<div className="
				relative flex justify-center items-center w-fit mx-auto max-w-full overflow-x-auto [scrollbar-width:none]
			">
				{aplicaciones.map(aplicacion => (
					<Aplicacion
						key={aplicacion.titulo}
						src={aplicacion.src}
						alt={aplicacion.alt}
						titulo={aplicacion.titulo}
						activa={aplicacion.titulo === appActiva}
						onAppActiva={() => useAppActiva(aplicacion.titulo)}
					/>
				))}
			</div>
		</div>
	)
}
