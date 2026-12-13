import type { ImagenType } from "../types"
import minimize from "../../public/static/icons/minimize.svg"
import maximize from "../../public/static/icons/maximize.svg"
import cross from "../../public/static/icons/cross.svg"

const simbolos: ImagenType[] = [
	{ src: minimize, alt: "Minimize SVG", titulo: "minimize" },
	{ src: maximize, alt: "Maximize SVG", titulo: "maximize" },
	{ src: cross, alt: "Cross SVG", titulo: "cross" },
]

export default simbolos