import { Link, useNavigate, useLocation } from "react-router-dom";
import Logo from "./../../assets/images/nkLogo.webp";
import { scrollToSection, routeSections } from "../../utils";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const pages = [...routeSections, { path: "/resume", label: "Resume" }];

  const handleLogoClick = () => {
    if (location.pathname !== "/") {
      navigate("/");
    } else {
      scrollToSection("Home");
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="fixed top-0 right-0 left-0 z-30 lg:hidden">
      <header className="bg-neutral-800 z-30 w-full p-0 flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <div
            onClick={handleLogoClick}
            className="block lg:hidden label-mono text-label-mono text-primary cursor-pointer"
          >
            <img src={Logo} alt="logo" className="w-14 h-10" />
          </div>

          <nav className="hidden lg:flex items-center gap-3">
            {pages.map((page) => (
              <Link
                key={page.path}
                to={page.path}
                className={`uppercase text-xs tracking-[0.3em] transition-all duration-200 ${
                  isActive(page.path)
                    ? "text-primary"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {page.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex-1" />
      </header>
    </div>
  );
}

export default Header;
