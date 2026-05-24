import { useNavigate, useLocation } from "react-router-dom";
import Logo from "./../../assets/images/nkLogo.webp";
import { scrollToSection } from "../../utils";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoClick = () => {
    if (location.pathname !== "/") {
      navigate("/");
    } else {
      scrollToSection("Home");
    }
  };

  return (
    <div className="fixed top-0 right-0 left-0 z-30">
      <header className="bg-neutral-800 z-30 w-full p-0 flex justify-between items-center px-4 py-3 md:pl-80">
        {/* Logo - Hidden on mobile, visible on desktop */}
        <div
          onClick={handleLogoClick}
          className="hidden md:block label-mono text-label-mono text-primary"
        >
          <img src={Logo} alt="logo" className="w-14 h-10 cursor-pointer" />
        </div>

        {/* Right side empty - space for future elements */}
        <div className="flex-1" />
      </header>
    </div>
  );
}

export default Header;
