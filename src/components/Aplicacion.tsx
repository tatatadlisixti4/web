import type { ImagenType } from "../types"

type AplicacionProps = ImagenType

export default function Aplicacion({src, alt} : AplicacionProps) {
	return (
		<div className="size-9 px-2 py-1 rounded-md flex justify-center items-center cursor-pointer hover:bg-zinc-800">
			<img className="size-full" src={src} alt={alt} />
		</div>
	)
}
