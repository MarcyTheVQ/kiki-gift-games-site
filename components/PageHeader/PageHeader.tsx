import HomeButton from "@/components/HomeButton/HomeButton";
import { PICO8_PALETTE } from "@/lib/pico8";
import styles from "./PageHeader.module.scss";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  touchOnlySubtitle?: boolean;
};

const PageHeader = ({ title, subtitle, showBack = true, touchOnlySubtitle = false }: PageHeaderProps) => {
  return (
    <header className={styles.header}>
      <div className={styles.row}>
        <div className={styles.back}>{showBack && <HomeButton />}</div>
        <h1 className={styles.title} style={{ color: PICO8_PALETTE.LIGHT_GRAY }}>
          {title}
        </h1>
      </div>
      {subtitle && (
        <p className={touchOnlySubtitle ? `${styles.subtitle} ${styles.touchOnly}` : styles.subtitle}>{subtitle}</p>
      )}
    </header>
  );
};

export default PageHeader;
