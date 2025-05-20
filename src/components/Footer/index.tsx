import { useTranslations } from "next-intl";

const Footer = () => {
  const t = useTranslations("Index");

  return (
    <footer className="flex flex-col justify-between px-8 md:px-14 md:flex-row mb-4 mt-10">
      <div className="w-full flex flex-col items-center justify-center my-4">
        <small>
          © {new Date().getFullYear()} {t("footer.copyright")}
        </small>
        <small>{t("footer.design")}</small>
        <small>{t("footer.thanks")}</small>
      </div>
    </footer>
  );
};

export default Footer;
