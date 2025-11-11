import { useState } from 'react'

const navLinks = [
    { label: "Home", href: "#home"}, 
    { label: "Tentang", href: "#tentang"}, 
    { label: "Acara", href: "#acara"}, 
    { label: "Ucapan", href: "#ucapan"}, 
    { label: "Lokasi", href: "#lokasi"}
]

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="fixed w-full bg-pink-300"
    )
}

export default Navbar