import aplicaciones from "../data/aplicaciones"
import Aplicacion from "./Aplicacion"

export default function Footer() {
	return (
		<div className="h-11 bg-zinc-900 rounded-t-lg flex justify-center">
		<div className="flex justify-center items-center w-fit">
				{aplicaciones.map(aplicacion => (
					<Aplicacion 
						key={aplicacion.titulo}
						src={aplicacion.src}
						alt={aplicacion.alt}
						titulo={aplicacion.titulo}
					/> 
				))}
			</div>
		</div>
	)
}
