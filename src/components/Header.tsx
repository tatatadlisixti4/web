import Pestaña from "./Pestaña"
import pestañas from "../data/pestañas"
import simbolos from "../data/simbolos"
import Simbolo from "./Simbolo"
import plus from "../../public/static/icons/plus.svg"
import down from "../../public/static/icons/down.svg"

type HeaderProps = {
	pestañaActiva: string
	onSeleccionar: (titulo: string) =>  void
}

export default function Header({pestañaActiva, onSeleccionar}:  HeaderProps) {
	return (
		<div className="h-11 w-full flex">
			<div className="flex-1 flex px-3 pt-2 gap-2 min-w-0">
				{pestañas.map(pestaña => (
					<Pestaña 
						key={pestaña.titulo}
						src={pestaña.src}
						alt={pestaña.alt}
						titulo={pestaña.titulo}
						activa={pestaña.titulo === pestañaActiva}
						onSeleccionar={() => onSeleccionar(pestaña.titulo)}
					/> 
				))}	
				<div className="
					relative w-18 gap-0.5 hidden sm:flex py-1 text-neutral-500 shrink-0
				"> 
					<div className="hidden absolute sm:flex left-1/2 top-1/2 -translate-x-1/2 translate-y-[-56%] text-neutral-300 text-xl">|</div>
					<div className="w-1/2 p-1 cursor-pointer hover:bg-zinc-600 rounded-sm transition-colors ease-linear">
						<img className="size-full" src={plus} alt="Plus" />
					</div>
					<div className="w-1/2 p-1.5 cursor-pointer hover:bg-zinc-600 rounded-sm transition-colors ease-linear">
						<img className="size-full" src={down} alt="Down" />
					</div>
				</div>
				<div className="
					ml-auto flex w-25 sm:w-38 p-1 rounded-md gap-2 justify-center items-center bg-zinc-700 shrink-0
					
				">
					{simbolos.map(simbolo => (
						<Simbolo 
							key={simbolo.titulo}
							src={simbolo.src}
							alt={simbolo.alt}
							titulo={simbolo.titulo}
						/>
					))}
				</div>
			</div>
		</div>
	)
}
