import { useTranslation } from "react-i18next";

const linkKeys = [
  "audioDescription", "helpCentre", "giftCards", "mediaCentre", "investorRelations", "jobs", 
  "termsOfUse", "privacy", "legalNotices", "cookiePreferences", "corporateInformation", "contactUs",
];

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="mt-16 bg-black text-gray-400 border-t border-white/10">
      <div className="mx-auto max-w-5xl px-6 md:px-12 py-12">
        {/* socials unchanged */}

        <ul className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 text-sm">
          {linkKeys.map((key) => (
            <li key={ key }>
              <a href="#" className="hover:underline">{ t(`footer.links.${key}`) }</a>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-xs">
          { t("footer.copyright", { year: new Date().getFullYear() }) }
        </p>
      </div>
    </footer>
  );
};

export default Footer;