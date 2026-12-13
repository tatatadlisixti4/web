import type { ImagenType } from "../types"
import windows from "../../public/static/icons/windows.svg"
import powershell from "../../public/static/icons/powershell.svg"
import chrome from "../../public/static/icons/chrome.svg"
import teams from "../../public/static/icons/teams.svg"
import spotify from "../../public/static/icons/spotify.svg"
import steam from "../../public/static/icons/steam.svg"
import code from "../../public/static/icons/code.svg"
import psql from "../../public/static/icons/psql.svg"
import excel from "../../public/static/icons/excel.svg"
import powerbi from "../../public/static/icons/powerbi.svg"
import obsidian from "../../public/static/icons/obsidian.svg"
import outlook from "../../public/static/icons/outlook.svg"

const aplicaciones: ImagenType[] = [
	{ src: windows, alt: "Windows SVG", titulo: "windows" },
	{ src: outlook, alt: "Outlook SVG", titulo: "outlook" },
	{ src: powershell, alt: "Powershell SVG", titulo: "Powershell" },
	{ src: chrome, alt: "Chrome SVG", titulo: "chrome" },
	{ src: code, alt: "Code SVG", titulo: "code" },
	{ src: obsidian, alt: "Obsidian SVG", titulo: "obsidian" },
	{ src: powerbi, alt: "Powerbi SVG", titulo: "powerbi" },
	{ src: psql, alt: "Psql SVG", titulo: "Psql" },
	{ src: excel, alt: "Excel SVG", titulo: "excel" },
	{ src: teams, alt: "Teams SVG", titulo: "teams" },
	{ src: steam, alt: "Steam SVG", titulo: "steam" },
	{ src: spotify, alt: "Spotify SVG", titulo: "spotify" },
]

export default aplicaciones