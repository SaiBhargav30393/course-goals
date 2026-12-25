import { type ReactNode } from "react";

interface HeaderProps {
  srcImg: string;
  alt: string;
  children: ReactNode;
}

const Header = ({ srcImg, alt, children }: HeaderProps) => {
  return (
    <header>
      <img src={srcImg} alt={alt} />
      {children}
    </header>
  );
};

export default Header;
