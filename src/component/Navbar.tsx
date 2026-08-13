function Navbar() {
  return (
    <nav className="flex items-center justify-between h-14 px-8 bg-[#3a3a3a] font-sans">
      <a href="#" className="text-[#c8c4bc] text-lg font-semibold no-underline">
       Jovan Store
      </a>

      <ul className="flex list-none gap-8 m-0 p-0">
        {['Home', 'About', 'Services', 'Contact'].map((item) => (
          <li key={item}>
            <a
              href="#"
              className="text-[#9e9a92] text-sm no-underline transition-colors duration-200 hover:text-[#ddd9d1]"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;