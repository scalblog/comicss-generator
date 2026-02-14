import Image from "next/image";
import styles from "../../app/page.module.css"; // ASK : quelle est la best practice ? 
// ASK :  si j ai un css conditionnel ? genre cn(...) 
import "./header.scss"; // ASK : lequel des 2 ?

export function Header() {
  return (
    <header className="header">
      <span className="header__logo">Conspiracy Generator</span>
      <nav className="header__nav">Made with
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
      </nav>
    </header>
  );
}
