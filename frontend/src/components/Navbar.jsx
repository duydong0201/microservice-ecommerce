import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Search, ShoppingBag, BookMarked, X, Menu, LogOut,
  ChevronDown, Package, Settings, BookOpen, ClipboardList,
  DollarSign, Users, UserCog, Activity, User,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import CartSidebar from "./CartSidebar";

const css = {
  bar:      { background:"rgba(15,17,23,0.96)", borderBottom:"1px solid rgba(255,255,255,0.07)", backdropFilter:"blur(16px)" },
  logoGrad: { background:"linear-gradient(135deg,#10b981 0%,#0d9488 100%)", boxShadow:"0 4px 14px rgba(16,185,129,0.30)" },
  search:   { background:"var(--bg3)", border:"1px solid var(--bdr)" },
  dropdown: { background:"var(--bg2)", border:"1px solid var(--bdr)", boxShadow:"0 16px 48px rgba(0,0,0,0.60)" },
  badge:    { background:"rgba(16,185,129,0.18)", color:"var(--em-light)", fontSize:"11px", padding:"2px 7px", borderRadius:"99px", fontWeight:600 },
};

const hov = (el, onIn, onOut) => ({
  onMouseEnter: e => { Object.assign(e.currentTarget.style, onIn);  },
  onMouseLeave: e => { Object.assign(e.currentTarget.style, onOut); },
});

export default function Navbar() {
  const { t } = useTranslation();
  const { totalItems, setIsOpen: openCart } = useCart();
  const { user, isAuthenticated, logout }   = useAuth();
  const [so, setSo] = useState(false);
  const [mo, setMo] = useState(false);
  const [uo, setUo] = useState(false);
  const [q,  setQ]  = useState("");
  const nav = useNavigate();

  const role = user?.role, isAdmin = role==="manager", isStaff = role==="staff", isCust = !isAdmin&&!isStaff;

  const doSearch = e => { e.preventDefault(); if(q.trim()){ nav(`/category/all?search=${encodeURIComponent(q.trim())}`); setSo(false); setQ(""); }};
  const doLogout = () => { logout(); setUo(false); nav("/"); };

  const links = [
    { to:"/",              label: t("navbar.home"),  end:true,  show:true },
    { to:"/category/all",  label: t("navbar.categories"),   end:false, show:true },
    { to:"/orders",        label: t("navbar.orders"),   end:false, show:isAuthenticated&&isCust },
    { to:"/admin/products",label: t("navbar.products"),   end:false, show:isAuthenticated&&(isAdmin||isStaff) },
    { to:"/admin/orders",  label: t("navbar.dashboard_orders"),        end:false, show:isAuthenticated&&isAdmin },
    { to:"/admin/revenue", label: t("navbar.revenue"),  end:false, show:isAuthenticated&&isAdmin },
    { to:"/admin/staff",   label: t("navbar.staff"),  end:false, show:isAuthenticated&&isAdmin },
    { to:"/admin/users",   label: t("navbar.users"), end:false, show:isAuthenticated&&isAdmin },
    { to:"/admin/analytics",label: t("navbar.analytics"),  end:false, show:isAuthenticated&&isAdmin },
  ].filter(l=>l.show);

  const iconBtn = { color:"var(--t2)", padding:"8px", borderRadius:"8px", transition:"all .15s", cursor:"pointer", background:"transparent", border:"none" };

  return (
    <>
      {/* ── Promo bar ── */}
      <div className="promo-stripe text-center py-2 text-xs font-medium text-white">
        {t("navbar.promo")}
      </div>

      {/* ── Main nav ── */}
      <header className="sticky top-0 z-40" style={css.bar}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-15 py-3 gap-4">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center transition-all group-hover:scale-105" style={css.logoGrad}>
                <BookMarked size={17} strokeWidth={2.2} className="text-white" />
              </div>
              <div className="hidden sm:block leading-tight">
                <p className="font-serif font-bold text-base text-white">ShopZone</p>
                <p className="text-xs" style={{color:"var(--t3)"}}>E-Commerce</p>
              </div>
            </Link>

            {/* Desktop links */}
            <ul className="hidden md:flex items-center gap-0.5 ml-1">
              {links.map(({to,label,end})=>(
                <li key={to}>
                  <NavLink to={to} end={!!end}
                    className="px-3 py-2 rounded-lg text-sm font-medium block transition-all"
                    style={({isActive})=>isActive?{color:"var(--em-light)",background:"rgba(16,185,129,0.12)"}:{color:"var(--t2)"}}
                    onMouseEnter={e=>{ if(!e.currentTarget.className.includes("active")){e.currentTarget.style.color="var(--t1)";e.currentTarget.style.background="rgba(255,255,255,0.05)";} }}
                    onMouseLeave={e=>{ if(!e.currentTarget.className.includes("active")){e.currentTarget.style.color="var(--t2)";e.currentTarget.style.background="transparent";} }}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex-1"/>

            {/* Search box (always visible on md+) */}
            {so ? (
              <form onSubmit={doSearch} className="hidden md:flex items-center rounded-lg px-3 py-2 w-64 gap-2" style={css.search}>
                <Search size={14} style={{color:"var(--t3)"}} className="shrink-0"/>
                <input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder={t("navbar.search_placeholder")}
                  className="bg-transparent text-sm outline-none flex-1 text-white" style={{caretColor:"var(--em)"}}/>
                <button type="button" onClick={()=>{setSo(false);setQ("");}} style={{color:"var(--t3)",background:"none",border:"none",cursor:"pointer"}}>
                  <X size={14}/>
                </button>
              </form>
            ) : (
              <button className="hidden md:flex" style={iconBtn} onClick={()=>setSo(true)} aria-label={t("navbar.search_aria")}
                {...hov(null,{color:"var(--t1)",background:"rgba(255,255,255,0.06)"},{color:"var(--t2)",background:"transparent"})}>
                <Search size={19}/>
              </button>
            )}

            {/* Cart */}
            {(!isAuthenticated||isCust) && (
              <button style={iconBtn} className="relative"
                onClick={()=>openCart(true)} aria-label={t("navbar.cart_aria")}
                onMouseEnter={e=>Object.assign(e.currentTarget.style,{color:"var(--t1)",background:"rgba(255,255,255,0.06)"})}
                onMouseLeave={e=>Object.assign(e.currentTarget.style,{color:"var(--t2)",background:"transparent"})}>
                <ShoppingBag size={19}/>
                {totalItems>0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-white font-bold"
                    style={{background:"var(--em)",fontSize:"10px",boxShadow:"0 2px 8px var(--em-glow)"}}>
                    {totalItems>9?"9+":totalItems}
                  </span>
                )}
              </button>
            )}

            {/* User menu */}
            {isAuthenticated ? (
              <div className="relative hidden sm:block">
                <button onClick={()=>setUo(v=>!v)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg transition-all"
                  style={{border:"1px solid var(--bdr)",background:"var(--bg2)"}}
                  onMouseEnter={e=>e.currentTarget.style.borderColor="var(--em)"}
                  onMouseLeave={e=>e.currentTarget.style.borderColor="var(--bdr)"}>
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{background:"linear-gradient(135deg,var(--em) 0%,#0d9488 100%)"}}>
                    {user?.first_name?.charAt(0).toUpperCase()??<User size={14}/>}
                  </div>
                  <span className="text-sm font-medium max-w-24 truncate" style={{color:"var(--t1)"}}>{user?.first_name??t("navbar.account")}</span>
                  <ChevronDown size={13} style={{color:"var(--t3)"}} className={`transition-transform ${uo?"rotate-180":""}`}/>
                </button>

                {uo && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={()=>setUo(false)}/>
                    <div className="absolute right-0 top-full mt-2 z-20 rounded-xl py-1.5 min-w-52" style={css.dropdown}>
                      <div className="px-4 py-3" style={{borderBottom:"1px solid var(--bdr2)"}}>
                        <p className="text-sm font-semibold text-white">{user?.first_name} {user?.last_name}</p>
                        <p className="text-xs truncate" style={{color:"var(--t3)"}}>{user?.email}</p>
                        {(isAdmin||isStaff)&&<span style={css.badge} className="inline-block mt-1 capitalize">{role}</span>}
                      </div>
                      <Link to="/profile" onClick={()=>setUo(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors"
                        style={{color:"var(--t2)"}}
                        onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,0.04)";e.currentTarget.style.color="var(--t1)";}}
                        onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color="var(--t2)";}}>
                        <Settings size={14}/> {t("navbar.profile")}
                      </Link>
                      <button onClick={doLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors"
                        style={{color:"#f87171"}}
                        onMouseEnter={e=>e.currentTarget.style.background="rgba(248,113,113,0.08)"}
                        onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                        <LogOut size={14}/> {t("navbar.logout")}
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/login" className="text-sm font-medium px-3 py-2 rounded-lg transition-colors"
                  style={{color:"var(--t2)"}}
                  onMouseEnter={e=>{e.currentTarget.style.color="var(--t1)";e.currentTarget.style.background="rgba(255,255,255,0.05)";}}
                  onMouseLeave={e=>{e.currentTarget.style.color="var(--t2)";e.currentTarget.style.background="transparent";}}>
                  {t("navbar.login")}
                </Link>
                <Link to="/register" className="btn-primary text-sm px-4 py-2">{t("navbar.register")}</Link>
              </div>
            )}

            <button className="flex md:hidden p-2 rounded-lg transition-colors"
              style={{color:"var(--t2)",background:"none",border:"none",cursor:"pointer"}}
              onClick={()=>setMo(v=>!v)} aria-label={t("navbar.menu")}>
              {mo?<X size={20}/>:<Menu size={20}/>}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {mo && (
          <div className="md:hidden border-t px-4 py-3 space-y-0.5" style={{background:"var(--bg2)",borderColor:"var(--bdr)"}}>
            {links.map(({to,label,end})=>(
              <NavLink key={to} to={to} end={!!end} onClick={()=>setMo(false)}
                className="block px-4 py-2.5 text-sm rounded-xl transition-colors"
                style={({isActive})=>isActive?{background:"rgba(16,185,129,0.15)",color:"var(--em-light)",fontWeight:600}:{color:"var(--t2)"}}>
                {label}
              </NavLink>
            ))}
            <div className="pt-2 mt-2" style={{borderTop:"1px solid var(--bdr2)"}}>
              {isAuthenticated ? (
                <>
                  <Link to="/profile" onClick={()=>setMo(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm rounded-xl" style={{color:"var(--t2)"}}>
                    <Settings size={14}/> {t("navbar.profile")}
                  </Link>
                  <button onClick={()=>{doLogout();setMo(false);}}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm rounded-xl" style={{color:"#f87171"}}>
                    <LogOut size={14}/> {t("navbar.logout")}
                  </button>
                </>
              ) : (
                <div className="flex gap-2 pt-1">
                  <Link to="/login" onClick={()=>setMo(false)}
                    className="flex-1 text-center py-2.5 rounded-xl text-sm font-medium"
                    style={{border:"1px solid var(--bdr)",color:"var(--t2)"}}>
                    {t("navbar.login")}
                  </Link>
                  <Link to="/register" onClick={()=>setMo(false)} className="btn-primary flex-1 text-center py-2.5 rounded-xl">
                    {t("navbar.register")}
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
      <CartSidebar/>
    </>
  );
}
