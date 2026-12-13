import Header from "./components/Header"
import Principal from "./components/Principal"
import Footer from "./components/Footer"
import { useState } from "react"
import pestañas from "./data/pestañas"

export default function App() {
	const [pestañaActiva, setPestañaActiva] = useState<string>(pestañas[0].titulo)
	return (
		<div className="h-screen bg-neutral-800 flex flex-col">
			<Header 
				pestañaActiva={pestañaActiva}
				onSeleccionar={setPestañaActiva}
			/>
			<Principal 
				pestañaActiva={pestañaActiva}
			/>
			<Footer />
		</div>
	)
}

