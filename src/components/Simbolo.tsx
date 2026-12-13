import type { ImagenType } from "../types"

type SimboloProps = ImagenType

export default function Simbolo({src, alt}: SimboloProps ) {
  return (
	<div className="rounded-md w-1/3 h-full hover:bg-neutral-500 cursor-pointer transition-colors ease-linear">
		<img className="size-full px-3 py-2" src={src} alt={alt} />
	</div>
  )
}
