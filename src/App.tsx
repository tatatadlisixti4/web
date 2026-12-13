import Header from "./components/Header"
import Principal from "./components/Principal"
import Footer from "./components/Footer"

export default function App() {
	return (
		<div className="h-screen bg-neutral-800 flex flex-col">
			<Header />
			<Principal />
			<Footer />
		</div>
	)
}

