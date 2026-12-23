import Image from "next/image";

const Header = () => {
    return (
        <header className="flex justify-around p-4">
            <div className="font-bold font-2xl">
                <Image
                    src="/logo.svg"
                    alt="logo"
                    width={32}
                    height={32}
                />
            </div>
            <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                <a href="/" className="hover:underline">Home</a>
                <a href="/projects" className="hover:underline">Projects</a>
                <a href="/products" className="hover:underline">Products</a>
                <a href="/about-me" className="hover:underline">About Me</a>
            </nav>
        </header>
    );
}

export default Header
