import { Popover } from "@headlessui/react";
import HeaderLogo from "./HeaderLogo";
import Hamburger, { HamburgerButton } from "./Hamburger";
import AuthButtons from "./AuthButtons";
import HeaderMainNav from "./HeaderMainNav";
import VolumeUnitToggle from "@/features/volumeUnit/VolumeUnitToggle";

const Header = () => {
  return (
    <Popover className="relative bg-white mb-4">
      <div
        className="absolute inset-0 shadow z-30 pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-20">
        <div className="flex justify-between items-center px-4 py-5 md:px-6  md:py-4 md:justify-start md:space-x-10">
          <HeaderLogo />
          <div className="flex items-center gap-4 md:order-last">
            <VolumeUnitToggle />
            <div className="-mr-2 -my-2 md:hidden">
              <HamburgerButton />
            </div>
          </div>
          <HeaderMainNav />
          <AuthButtons />
        </div>
        <Hamburger />
      </div>
    </Popover>
  );
};

export default Header;
