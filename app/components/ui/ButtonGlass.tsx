import React from 'react'
import Link from 'next/link'
type Props = {
    href: string,
    children: React.ReactNode;
}
function ButtonGlass({ href, children }: Props) {
    return (
        <Link
            href={href}
            className="group uppercase tracking-wide text-accent bg-accent/10 px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 flex items-center gap-2  border border-accent/20 hover:border-accent/50 transition-all duration-300 hover:scale-105"
        >
            {children}
        </Link>
    )
}

export default ButtonGlass