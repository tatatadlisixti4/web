import Powershell from "./Powershell"

export default function Principal() {
	return (
		<div className="flex-1 p-2 min-h-0">
			<div className="bg-black w-full h-full rounded-md px-5 pt-4 pb-6">
				<div className="h-full overflow-y-auto">
					<Powershell />
				</div>
			</div>
		</div>
	)
}
