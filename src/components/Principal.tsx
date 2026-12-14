import Powershell from "./Powershell"
import Ubuntu from "./Ubuntu"
import Psql from "./Psql"

const vistas: Record<string, React.ReactNode> = {
	Powershell: <Powershell />,
	Ubuntu: <Ubuntu />,
	Psql: <Psql />
}

const fondos: Record<string, string> = {
	Powershell: "#000000",
	Ubuntu: "#300a24",
	Psql: "#002456"
}

type PrincipalProps = {
	pestañaActiva: string
} 

export default function Principal({pestañaActiva}: PrincipalProps) {
	const fondo = fondos[pestañaActiva] ?? "#000000"
	return (
		<div className="flex-1 p-2 min-h-0">
			<div 
				style={{"--fondo": fondo} as React.CSSProperties}
				className="bg-[var(--fondo)] w-full h-full rounded-md px-4 pt-3 pb-5"
			>
				<div className="
					h-full 
					overflow-y-auto 
					overflow-x-auto 
					[&::-webkit-scrollbar]:w-1.5
					[&::-webkit-scrollbar]:h-1.5
					[&::-webkit-scrollbar]:bg-[var(--fondo)]
					[&::-webkit-scrollbar-track]:bg-[var(--fondo)]
					[&::-webkit-scrollbar-thumb]:bg-[#4d4d4d]
					[&::-webkit-scrollbar-thumb]:rounded-sm
					[&::-webkit-scrollbar-thumb:hover]:cursor-pointer
					[&::-webkit-scrollbar-thumb:hover]:bg-[#6b6b6b]
					[&::-webkit-scrollbar-corner]:bg-[var(--fondo)]
					[&::-webkit-scrollbar-button]:hidden
				">
					{vistas[pestañaActiva]}
				</div>
			</div>
		</div>
	)
}
