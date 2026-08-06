import { useState } from "react";
import TopHeader from "./TopHeader";
import BottomHeader from "./BottomHeader";
import All from "./All";

function Header() {
  const [isAllMenuOpen, setIsAllMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50">
        <TopHeader />

        <BottomHeader
          onOpenMenu={() => setIsAllMenuOpen(true)}
        />
      </header>

      <All
        isOpen={isAllMenuOpen}
        onClose={() => setIsAllMenuOpen(false)}
      />
    </>
  );
}

export default Header;