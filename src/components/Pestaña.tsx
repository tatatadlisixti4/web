import type { ImagenType } from "../types"

type PestañaProps = ImagenType & {
	activa: boolean
	onSeleccionar: () => void

}

export default function Pestaña({src, alt, titulo, activa, onSeleccionar}: PestañaProps) {
	return (
		<div 
			onClick={onSeleccionar}
			className={
				` rounded-lg w-60 shadow flex justify-center items-center pr-1 pl-2 gap-2 cursor-pointer hover:bg-black transition-colors ease-linear 
				${activa ? "bg-black" : "bg-neutral-700"}
				`
			}
		>
			<img className="w-5" src={src} alt={alt} />
			<p className="flex-1 text-white text-[12px]">{titulo}</p>

			<div className="p-1 cursor-pointer rounded-md hover:bg-neutral-900 hover:shadow">
				<img className="w-5" src="/static/icons/cross.svg" alt="Equis SVG" />
			</div>
		</div>
	)
}