import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { BookMarked, Instagram, Twitter, Github, Phone, Mail, MapPin, Shield, Truck, RefreshCw, Headphones } from "lucide-react";

const PERKS_KEY = [
  { icon: Truck,      key: "free_shipping" },
  { icon: RefreshCw,  key: "return_30_days" },
  { icon: Shield,     key: "secure_payment" },
  { icon: Headphones, key: "support_24_7" },
];

const LINKS_KEY = {
  "shopping":  [["latest_products"],["on_sale"],["best_sellers"],["all_products"]],
  "company":  [["about_us"],["blog"],["news"],["careers"]],
  "support":  [["faq"],["shipping"],["returns"],["contact"]],
};

export default function Footer() {
  const { t } = useTranslation();
  
  return (
    <footer style={{background:"#0b0e17", borderTop:"1px solid rgba(255,255,255,0.06)"}}>

      {/* Perks row */}
      <div style={{background:"var(--bg2)", borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {PERKS_KEY.map(({icon:Icon, key})=>(
              <div key={key} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                     style={{background:"rgba(16,185,129,0.12)",border:"1px solid rgba(16,185,129,0.20)"}}>
                  <Icon size={18} style={{color:"var(--em-light)"}}/>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t(`footer.${key}`)}</p>
                  <p className="text-xs" style={{color:"var(--t3)"}}>{t(`footer.${key}_sub`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5 w-fit group">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center transition-all group-hover:scale-105"
                style={{background:"linear-gradient(135deg,var(--em) 0%,#0d9488 100%)",boxShadow:"0 4px 14px rgba(16,185,129,0.30)"}}>
                <BookMarked size={17} strokeWidth={2.2} className="text-white"/>
              </div>
              <div>
                <p className="font-serif font-bold text-base text-white">ShopZone</p>
                <p className="text-xs" style={{color:"var(--t3)"}}>Microservice E-Commerce</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs mb-6" style={{color:"var(--t2)"}}>
              {t("footer.description")}
            </p>
            <div className="space-y-2.5 mb-6">
              {[
                [Phone, "phone"],
                [Mail,  "email"],
                [MapPin,"location"],
              ].map(([Icon,key])=>(
                <div key={key} className="flex items-center gap-2.5">
                  <Icon size={14} style={{color:"var(--em)"}}/>
                  <span className="text-sm" style={{color:"var(--t2)"}}>{t(`footer.${key}`)}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2.5">
              {[["instagram",Instagram],["twitter",Twitter],["github",Github]].map(([key,Icon])=>(
                <a key={key} href="#" aria-label={t(`footer.${key}`)}
                   className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-105"
                   style={{background:"var(--bg3)",border:"1px solid var(--bdr)",color:"var(--t2)"}}
                   onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--em)";e.currentTarget.style.color="var(--em-light)";}}
                   onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bdr)";e.currentTarget.style.color="var(--t2)";}}>
                  <Icon size={15}/>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(LINKS_KEY).map(([headingKey,itemKeys])=>(
            <div key={headingKey}>
              <h3 className="text-sm font-bold text-white mb-4">{t(`footer.${headingKey}`)}</h3>
              <ul className="space-y-2.5">
                {itemKeys.map((labelKey)=>(
                  <li key={labelKey}>
                    <Link to="/" className="text-sm transition-colors block" style={{color:"var(--t2)"}}
                      onMouseEnter={e=>e.currentTarget.style.color="var(--em-light)"}
                      onMouseLeave={e=>e.currentTarget.style.color="var(--t2)"}>
                      {t(`footer.${labelKey}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
             style={{borderTop:"1px solid rgba(255,255,255,0.06)"}}>
          <p className="text-xs" style={{color:"var(--t3)"}}>
            {t("footer.copyright", { year: new Date().getFullYear() })}
          </p>
          <div className="flex gap-5">
            {["policy","terms","cookies"].map(key=>(
              <a key={key} href="#" className="text-xs transition-colors" style={{color:"var(--t3)"}}
                 onMouseEnter={e=>e.currentTarget.style.color="var(--em-light)"}
                 onMouseLeave={e=>e.currentTarget.style.color="var(--t3)"}>
                {t(`footer.${key}`)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
