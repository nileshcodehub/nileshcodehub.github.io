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
    <div className="fixed top-0 right-0 left-0 z-40">
      <header className="bg-neutral-800 z-40 w-full p-0 flex justify-between items-center px-4 py-2 md:pl-64">
        {/* Logo - Hidden on mobile since sidebar menu is there, visible on desktop */}
        <div
          onClick={handleLogoClick}
          className="hidden md:block label-mono text-label-mono text-primary py-2"
        >
          <img src={Logo} alt="logo" className="w-14 h-10 cursor-pointer" />
        </div>

        {/* Empty spacer on mobile to keep layout balanced */}
        <div className="md:hidden" />

        {/* Right side empty for now - or add additional elements as needed */}
        <div />
      </header>
    </div>
  );
}

export default Header;
