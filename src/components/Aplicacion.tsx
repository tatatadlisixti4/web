import type { ImagenType } from "../types"

type AplicacionProps = ImagenType & {
	activa: boolean
	onAppActiva: () => void
}

export default function Aplicacion({src, alt, activa} : AplicacionProps) {
	return (
		<div className={
			`size-8 shrink-0 px-2 py-1 rounded-md flex justify-center items-center cursor-pointer hover:bg-zinc-800 
			sm:size-9
			${activa ? "bg-zinc-800" : ""}`
			
		}>
			<img className="size-full" src={src} alt={alt} />
		</div>
	)
}
