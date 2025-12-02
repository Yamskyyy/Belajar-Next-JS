import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import ThemeSwitcher from './ThemeSwitcher'

function Header() {
  return (
    <header className='header'>
        <nav>
            <div className="logo"><Link href="/"><Image src="https://images.ctfassets.net/c63hsprlvlya/IacLLeOBR5WCvdCPqKuff/6860b5cc464c4f54703a2befa3f706b4/nextjs3.webp" alt="Logo" width={30} height={30}/></Link></div>
            <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/posts">Posts</Link>
            <Link href="/about">About</Link>
        </div>
        <ThemeSwitcher/>
        </nav>
        
    </header>
  )
}

export default Header