import type { ImagenType } from "../types"

type SimboloProps = ImagenType

export default function Simbolo({src, alt}: SimboloProps ) {
  return (
	<div className="rounded-md w-1/3 h-full hover:bg-neutral-500 cursor-pointer transition-colors ease-linear">
		<img className="size-full p-2 sm:px-2 sm:py-1 md:px-3 md:py-2" src={src} alt={alt} />
	</div>
  )
}
