import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Loader2, Zap, Star, TrendingUp, Package } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import { useProducts } from "../hooks/useProducts";
import { useCatalog } from "../hooks/useCatalog";
import { useAuth } from "../context/AuthContext";
import { getRecommendations } from "../api/recommendations";

const PH = "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80";

function recToProduct(r) {
  return {
    id: r.product_id, title: r.title, brand: r.brand || "",
    author: r.brand || "", price: r.price != null ? Number(r.price) : null,
    image: r.cover_image || PH, category_id: r.category_id,
    product_type: r.product_type || "BOOK",
  };
}

/* ── Section heading ── */
function SectionHead({ title, sub, linkTo, linkLabel }) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-white">{title}</h2>
        {sub && <p className="text-sm mt-0.5" style={{color:"var(--t2)"}}>{sub}</p>}
      </div>
      {linkTo && (
        <Link to={linkTo}
          className="text-sm font-medium flex items-center gap-1 transition-colors"
          style={{color:"var(--em-light)"}}
          onMouseEnter={e=>e.currentTarget.style.color="var(--em)"}
          onMouseLeave={e=>e.currentTarget.style.color="var(--em-light)"}>
          {linkLabel??"View All"} <ArrowRight size={14}/>
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { user, isAuthenticated } = useAuth();
  const [recs,    setRecs]    = useState([]);
  const [recsLd,  setRecsLd]  = useState(true);

  useEffect(() => {
    let cancelled = false;
    setRecsLd(true);
    const cid = isAuthenticated && user?.id && user?.role === "customer" ? user.id : 0;
    getRecommendations(cid, { limit: 8 })
      .then(d => { if (!cancelled && d.recommendations?.length) setRecs(d.recommendations.map(recToProduct)); })
      .catch(() => { if (!cancelled) setRecs([]); })
      .finally(() => { if (!cancelled) setRecsLd(false); });
    return () => { cancelled = true; };
  }, [isAuthenticated, user?.id, user?.role]);

  const { results: products, loading, error } = useProducts({ page_size: 50,
    ...(activeCategory !== "all" ? { category_id: activeCategory } : {}) });
  const { categories } = useCatalog();
  const cats = categories.length > 0 ? categories : [{ id:"all", name:"All", slug:"all" }];

  const displayed = useMemo(() => {
    if (activeCategory === "all") return products.slice(0, 8);
    return products.filter(p => String(p.category_id) === String(activeCategory)).slice(0, 8);
  }, [products, activeCategory]);

  const topPicks = useMemo(() => products.slice(0, 4), [products]);

  /* ── stat boxes ── */
  const stats = [
    { icon: Package,    num:"100.000+", label:"Products"         },
    { icon: Star,       num:"4.8/5",    label:"Average Rating"   },
    { icon: TrendingUp, num:"500.000+", label:"Orders/Month"     },
    { icon: Zap,        num:"<24h",     label:"Fast Shipping"    },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{background:"var(--bg)"}}>
      <Navbar />

      <main className="flex-1">

        {/* ── Hero banner ── */}
        <section className="animate-fade-up" style={{background:"linear-gradient(135deg,#0d1a14 0%,#0f1117 60%,#111827 100%)"}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-xs font-semibold"
                     style={{background:"rgba(16,185,129,0.15)", border:"1px solid rgba(16,185,129,0.30)", color:"var(--em-light)"}}>
                  <Zap size={12}/> Flash Sale · Save up to 70%
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
                  Leading E-Commerce<br/>
                  <span style={{color:"var(--em-light)"}}>Platform</span>
                </h1>
                <p className="text-base mb-8 leading-relaxed" style={{color:"var(--t2)"}}>
                  Over 100,000 products from thousands of sellers. AI-powered personalized recommendations, fast nationwide delivery.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link to="/category/all" className="btn-primary px-7 py-3 text-base rounded-xl">
                    Shop Now
                  </Link>
                  <Link to="/category/all" className="btn-outline px-6 py-3 text-base rounded-xl">
                    Explore Products
                  </Link>
                </div>
              </div>

              {/* Featured books visual */}
              <div className="hidden md:flex gap-4 justify-end">
                {products.slice(0,3).map((p,i)=>(
                  <Link key={p.id} to={`/product/${p.id}`}
                    className="card-dark rounded-2xl overflow-hidden group transition-all"
                    style={{width:"130px", transform:`translateY(${i===1?"0":i===0?"-12px":"12px"})`}}>
                    <img src={p.image||PH} alt={p.title}
                         className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"/>
                    <div className="p-2.5">
                      <p className="text-xs font-semibold text-white truncate">{p.title}</p>
                      <p className="text-xs mt-0.5" style={{color:"var(--em-light)"}}>
                        {p.price ? `${p.price.toLocaleString("vi-VN")}đ` : ""}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats bar ── */}
        <div style={{background:"var(--bg2)", borderTop:"1px solid var(--bdr)", borderBottom:"1px solid var(--bdr)"}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map(({icon:Icon,num,label})=>(
                <div key={label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                       style={{background:"rgba(16,185,129,0.12)",border:"1px solid rgba(16,185,129,0.20)"}}>
                    <Icon size={18} style={{color:"var(--em-light)"}}/>
                  </div>
                  <div>
                    <p className="text-base font-bold text-white">{num}</p>
                    <p className="text-xs" style={{color:"var(--t3)"}}>{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── AI Recommendations ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up animate-delay-1">
          <SectionHead
            title={isAuthenticated && user?.role==="customer" ? "Personalized for You" : "Popular Products"}
            sub="Curated by AI"
            linkTo="/category/all"
          />
          {recsLd ? (
            <div className="flex justify-center py-12">
              <Loader2 size={28} className="animate-spin" style={{color:"var(--em)"}}/>
            </div>
          ) : recs.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {recs.map(p => <ProductCard key={p.id} product={p}/>)}
            </div>
          ) : (
            <p className="text-center py-8 text-sm" style={{color:"var(--t3)"}}>
              {isAuthenticated && user?.role==="customer"
                ? "Purchase more products to get personalized recommendations."
                : "No recommendations available yet."}
            </p>
          )}
        </section>

        {/* ── Promo banner ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 animate-fade-up animate-delay-2">
          <div className="rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
               style={{background:"linear-gradient(135deg,rgba(16,185,129,0.20) 0%,rgba(13,148,136,0.12) 100%)",
                       border:"1px solid rgba(16,185,129,0.25)"}}>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{color:"var(--em-light)"}}>Special Offer</p>
              <h3 className="font-serif text-2xl font-bold text-white">Buy 3 Get 50% Off — Fashion & Home</h3>
              <p className="text-sm mt-1" style={{color:"var(--t2)"}}>Valid until end of month. Choose any 3 products in the same category, automatically get 50% off.</p>
            </div>
            <Link to="/category/all" className="btn-primary px-8 py-3 rounded-xl shrink-0">
              Shop Now
            </Link>
          </div>
        </section>

        {/* ── Browse by category + grid ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 animate-fade-up animate-delay-3">
          {error && (
            <div className="mb-6 p-4 rounded-xl text-sm"
                 style={{background:"rgba(245,158,11,0.10)",border:"1px solid rgba(245,158,11,0.25)",color:"var(--amb-light)"}}>
              Unable to load data. Please check if backend is running.
            </div>
          )}

          <SectionHead title="Explore Products by Category" linkTo="/category/all"/>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            <CategoryFilter activeCategory={activeCategory} onSelect={setActiveCategory} categories={cats}/>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 size={32} className="animate-spin" style={{color:"var(--em)"}}/>
            </div>
          ) : displayed.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-8 gap-4">
              {displayed.map(p => <ProductCard key={p.id} product={p}/>)}
            </div>
          ) : (
            <div className="text-center py-20" style={{color:"var(--t3)"}}>
              <p>No products in this category.</p>
              <button onClick={()=>setActiveCategory("all")}
                className="mt-4 text-sm transition-colors"
                style={{color:"var(--em-light)"}}
                onMouseEnter={e=>e.currentTarget.style.color="var(--em)"}
                onMouseLeave={e=>e.currentTarget.style.color="var(--em-light)"}>
                View All Products
              </button>
            </div>
          )}

          <div className="mt-10 text-center">
            <Link to={`/category/${activeCategory}`}
              className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-xl transition-all"
              style={{border:"1px solid rgba(16,185,129,0.30)",color:"var(--em-light)"}}
              onMouseEnter={e=>{e.currentTarget.style.background="rgba(16,185,129,0.10)";e.currentTarget.style.borderColor="var(--em)";}}
              onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.borderColor="rgba(16,185,129,0.30)";}}>
              View More Products <ArrowRight size={15}/>
            </Link>
          </div>
        </section>

        {/* ── Top Picks ── */}
        {topPicks.length > 0 && (
          <section className="animate-fade-up animate-delay-4"
                   style={{background:"var(--bg2)",borderTop:"1px solid var(--bdr)",borderBottom:"1px solid var(--bdr)"}}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
              <SectionHead title="Featured Products" sub="Top-loved items" linkTo="/category/all"/>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {topPicks.map((p,i)=>(
                  <Link key={p.id} to={`/product/${p.id}`}
                    className="card-dark rounded-2xl overflow-hidden flex flex-col group">
                    <div className="relative overflow-hidden" style={{height:"200px"}}>
                      <img src={p.image||PH} alt={p.title}
                           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                      {i===0&&(
                        <span className="absolute top-3 left-3 px-2 py-0.5 text-xs font-bold rounded-full"
                              style={{background:"var(--em)",color:"#fff"}}>
                          #1 Best Seller
                        </span>
                      )}
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <p className="text-xs mb-1" style={{color:"var(--t3)"}}>{p.brand||"Brand"}</p>
                      <h3 className="text-sm font-semibold text-white leading-snug mb-2 line-clamp-2">{p.title}</h3>
                      <div className="mt-auto flex items-center justify-between">
                        <p className="text-base font-bold" style={{color:"var(--em-light)"}}>
                          {p.price ? `${p.price.toLocaleString("vi-VN")}đ` : "Contact us"}
                        </p>
                        <div className="flex items-center gap-1">
                          <Star size={11} fill="currentColor" style={{color:"var(--amb-light)"}}/>
                          <span className="text-xs" style={{color:"var(--t2)"}}>4.{8-i}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Newsletter ── */}
        <section className="animate-fade-up animate-delay-5">
          <div className="max-w-2xl mx-auto px-4 py-20 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-xs font-semibold"
                 style={{background:"rgba(16,185,129,0.12)",border:"1px solid rgba(16,185,129,0.25)",color:"var(--em-light)"}}>
              📬 Subscribe to Our Newsletter
            </div>
            <h2 className="font-serif text-3xl font-bold text-white mb-3">
              Hot Products Every Week
            </h2>
            <p className="text-sm mb-8 leading-relaxed" style={{color:"var(--t2)"}}>
              Get notifications of new products, exclusive deals and personalized recommendations every week from our AI.
            </p>
            <form onSubmit={e=>e.preventDefault()}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="email@example.com"
                className="flex-1 px-4 py-3 rounded-xl text-sm outline-none text-white"
                style={{background:"var(--bg3)",border:"1px solid var(--bdr)",caretColor:"var(--em)"}}
                onFocus={e=>e.target.style.borderColor="var(--em)"}
                onBlur={e=>e.target.style.borderColor="var(--bdr)"}/>
              <button type="submit" className="btn-primary shrink-0 px-6 py-3 rounded-xl">
                Subscribe
              </button>
            </form>
          </div>
        </section>

      </main>

      <Footer/>
    </div>
  );
}
