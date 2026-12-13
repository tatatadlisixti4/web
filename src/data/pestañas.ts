import type { ImagenType } from "../types"
import powershell from "../../public/static/icons/powershell.svg"
import ubuntu from "../../public/static/icons/ubuntu.svg"
import psql from "../../public/static/icons/psql.svg"

const pestañas: ImagenType[] = [
	{ src: powershell, alt: "Powershell SVG", titulo: "Powershell" },
	{ src: ubuntu, alt: "Ubuntu SVG", titulo: "Ubuntu" },
	{ src: psql, alt: "Psql SVG", titulo: "Psql" },
]

export default pestañas