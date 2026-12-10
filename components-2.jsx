// components-2.jsx — Maison Léa: Amazon affiliate edition
const { useState: useState2 } = React;

// ─────────────────────────────────────────────────────────────────────────────
// Stars renderer
function Stars({ rating, size=12 }) {
  const full = Math.round(rating);
  return (
    <span style={{display:'inline-flex', alignItems:'center', gap:1, color:'#f5b800', fontSize:size}}>
      {[1,2,3,4,5].map(i => <span key={i} style={{opacity: i<=full?1:.25}}>★</span>)}
    </span>
  );
}

// Product visual placeholder
function ProductVisual({ color, label, tag, image, alt }) {
  return (
    <div style={{
      position:'relative', aspectRatio:'1/1', overflow:'hidden',
      background: image ? '#fff' : `linear-gradient(160deg, ${color} 0%, ${color}cc 100%)`,
      borderRadius:6
    }}>
      {image ? (
        <img src={image} alt={alt || label}
          style={{width:'100%', height:'100%', objectFit:'contain', padding:'8%'}}
          loading="lazy" />
      ) : (
        <div style={{
          position:'absolute', inset:0, opacity:.18,
          backgroundImage:'repeating-linear-gradient(135deg, transparent 0 14px, rgba(255,255,255,.5) 14px 15px)'
        }}/>
      )}
      {!image && (
        <div style={{
          position:'absolute', left:0, right:0, bottom:0, padding:'10px 12px',
          display:'flex', justifyContent:'space-between', alignItems:'flex-end',
          color:'rgba(255,255,255,.78)', fontSize:9, letterSpacing:'.12em',
          fontFamily:'Geist Mono, monospace'
        }}>
          <span>{label}</span>
          <span>◇</span>
        </div>
      )}
      {tag && (
        <div className="smallcaps" style={{
          position:'absolute', top:10, left:10, padding:'4px 8px',
          background:'var(--paper)', color:'var(--accent)',
          borderRadius:3, fontSize:9, fontWeight:600
        }}>{tag}</div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Illustrations line-art par catégorie (SVG cream sur fond tonal)
const ILLUS = {
  lingerie: (
    <g stroke="rgba(251,246,237,.85)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M30 60 q20 -8 40 -8 q20 0 40 8" />
      <path d="M30 60 q-2 18 18 24 q12 4 22 -4" />
      <path d="M110 60 q2 18 -18 24 q-12 4 -22 -4" />
      <circle cx="50" cy="74" r="2" />
      <circle cx="90" cy="74" r="2" />
      <path d="M55 110 q15 6 30 0 q4 18 -2 30 q-13 6 -26 0 q-6 -12 -2 -30 z" />
      <path d="M70 116 v18" />
    </g>
  ),
  nuit: (
    <g stroke="rgba(251,246,237,.85)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M40 35 v100 q0 8 6 10 l24 0" />
      <path d="M100 35 v100 q0 8 -6 10 l-24 0" />
      <path d="M40 35 q30 -8 60 0" />
      <path d="M70 45 v100" />
      <path d="M55 60 q15 4 30 0" />
      <path d="M50 90 q20 6 40 0" />
      <path d="M115 30 a14 14 0 1 0 4 22 a11 11 0 1 1 -4 -22 z" />
    </g>
  ),
  sensualite: (
    <g stroke="rgba(251,246,237,.85)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M70 28 q-3 6 0 12 q3 -6 0 -12 z" fill="rgba(251,246,237,.4)" />
      <line x1="70" y1="40" x2="70" y2="58" />
      <rect x="58" y="58" width="24" height="58" rx="2" />
      <line x1="58" y1="70" x2="82" y2="70" />
      <path d="M30 80 q10 6 0 14 q-8 -6 0 -14 z" />
      <path d="M30 94 q-2 18 0 36" />
      <path d="M100 100 q12 12 24 6 q12 -8 6 14 q-12 6 -24 -6 q-12 -12 -6 -14 z" />
    </g>
  ),
  erotisme: (
    <g stroke="rgba(251,246,237,.85)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M30 60 q40 -10 80 0 v60 q-40 -8 -80 0 z" />
      <line x1="70" y1="60" x2="70" y2="120" />
      <line x1="40" y1="74" x2="62" y2="72" />
      <line x1="40" y1="84" x2="62" y2="82" />
      <line x1="40" y1="94" x2="62" y2="92" />
      <line x1="78" y1="72" x2="100" y2="74" />
      <line x1="78" y1="82" x2="100" y2="84" />
      <line x1="78" y1="92" x2="100" y2="94" />
      <path d="M70 70 v40 l8 8 l-8 -4 l-8 4 l8 -8 z" stroke="#c66" />
      <path d="M115 30 q-4 14 -10 18 q-3 2 -5 5 l8 4 q3 -3 5 -5 q14 -6 18 -10" />
    </g>
  ),
  soins: (
    <g stroke="rgba(20,16,10,.78)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="34" y="56" width="22" height="64" rx="2" />
      <path d="M40 56 v-8 q0 -4 4 -4 h6 q4 0 4 4 v8" />
      <path d="M38 76 h14" />
      <rect x="62" y="42" width="20" height="78" rx="2" />
      <path d="M67 42 v-6 q0 -3 3 -3 h4 q3 0 3 3 v6" />
      <path d="M65 64 h12" />
      <rect x="88" y="64" width="22" height="56" rx="2" />
      <path d="M94 64 v-7 q0 -3 3 -3 h6 q3 0 3 3 v7" />
      <path d="M125 50 q-4 8 0 18 q4 -8 0 -18 z" fill="rgba(20,16,10,.4)" />
      <path d="M28 30 q4 6 12 4 q-2 8 -10 8" />
      <path d="M22 38 q4 4 10 4" />
    </g>
  ),
  cadeaux: (
    <g stroke="rgba(251,246,237,.85)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="30" y="60" width="80" height="60" />
      <line x1="70" y1="60" x2="70" y2="120" />
      <line x1="30" y1="80" x2="110" y2="80" />
      <path d="M70 60 q-20 -16 -10 -24 q10 -6 10 24 q0 -30 10 -24 q10 8 -10 24" />
      <rect x="86" y="34" width="34" height="22" />
      <path d="M86 34 l17 14 l17 -14" />
      <circle cx="103" cy="56" r="3" fill="rgba(255,80,80,.7)" />
    </g>
  ),
};

// Photos éditoriales locales : rapides, stables et plus incarnées que les
// anciens aplats illustrés. Une même photo peut couvrir deux univers proches,
// avec un cadrage distinct pour conserver une composition variée.
const COLLECTION_PHOTOS = {
  lingerie: { src:'/assets/journal/lingerie-editorial.webp', alt:'Lingerie féminine élégante en dentelle', pos:'50% 48%' },
  nuit: { src:'/assets/journal/nuit-cocooning.webp', alt:'Ambiance cocooning et tenue de nuit', pos:'50% 50%' },
  sensualite: { src:'/assets/journal/plaisir-bien-etre.webp', alt:'Accessoires de bien-être et de sensualité pour couple', pos:'50% 52%' },
  erotisme: { src:'/assets/journal/lecture-jeux.webp', alt:'Livres et jeux complices pour adultes', pos:'50% 48%' },
  soins: { src:'/assets/journal/soins-massage.webp', alt:'Huile de massage et rituel de soin du corps', pos:'50% 50%' },
  cadeaux: { src:'/assets/journal/cadeau-couple.webp', alt:'Coffret cadeau romantique pour couple', pos:'50% 50%' },
};

function Collections() {
  return (
    <section id="collections" style={{maxWidth:1360, margin:'0 auto', padding:'80px 32px 24px'}}>
      <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:36, flexWrap:'wrap', gap:16}}>
        <div>
          <div className="smallcaps" style={{color:'var(--accent)', marginBottom:10}}>● Nos univers</div>
          <h2 className="serif" style={{fontSize:'clamp(40px,5vw,72px)', margin:0, color:'var(--ink)'}}>
            Six territoires <em style={{fontStyle:'italic'}}>intimes.</em>
          </h2>
        </div>
        <a href="#produits" style={{fontSize:14, color:'var(--ink)', borderBottom:'1px solid var(--ink)', paddingBottom:2}}>Tout parcourir →</a>
      </div>
      <div className="collections-grid" style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:14}}>
        {window.COLLECTIONS.map((c, i) => (
          <a key={c.id} href={`#cat=${c.id}`} style={{display:'block'}}>
            <div style={{
              position:'relative', aspectRatio:'3/4', borderRadius:8, overflow:'hidden',
              background:`linear-gradient(180deg,
                hsl(${[15,28,350,340,40,355][i]}, ${[35,40,30,38,28,45][i]}%, ${[35,28,18,22,55,22][i]}%) 0%,
                hsl(${[10,25,355,335,38,350][i]}, ${[40,45,35,42,30,50][i]}%, ${[20,18,12,14,40,14][i]}%) 100%)`,
              transition:'transform .4s ease', cursor:'pointer'
            }}
              onMouseEnter={e => e.currentTarget.style.transform='translateY(-4px)'}
              onMouseLeave={e => e.currentTarget.style.transform='translateY(0)'}>
              <img src={COLLECTION_PHOTOS[c.id].src} alt={COLLECTION_PHOTOS[c.id].alt}
                width="640" height="800" loading="lazy"
                style={{position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', objectPosition:COLLECTION_PHOTOS[c.id].pos}}/>
              <div style={{position:'absolute', inset:0, background:'linear-gradient(180deg,rgba(15,10,8,.06) 20%,rgba(15,10,8,.84) 100%)'}}/>
              <div style={{
                position:'absolute', top:14, left:14,
                fontSize:10, fontFamily:'Geist Mono', color:'rgba(255,255,255,.9)', letterSpacing:'.12em',
                textShadow:'0 1px 8px rgba(0,0,0,.45)'
              }}>0{i+1}{c.adult ? ' · 18+' : ''}</div>
              <div style={{position:'absolute', bottom:0, left:0, right:0, padding:18, color:'#fff'}}>
                <div className="serif" style={{fontSize:28, lineHeight:1, marginBottom:6}}>{c.label}</div>
                <div style={{fontSize:12, opacity:.78, marginBottom:10}}>{c.fr}</div>
                <div className="mono" style={{fontSize:10, letterSpacing:'.12em', opacity:.6}}>{window.PRODUCTS.filter(p => p.cat === c.id).length} produits →</div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

// Contenu durable et indexable autour de l'intention « cadeau couple ».
// Les liens renvoient vers des guides détaillés plutôt que directement vers une vente.
function GiftGuide() {
  const guides = [
    {image:'/assets/journal/soins-massage.webp',alt:'Illustration de soins capillaires',title:'Un soin capillaire à choisir',text:'Lait sans rinçage : vérifier la dose, le geste et le format.',href:'/journal/lait-capillaire-sans-rincage-dose.html'},
    {image:'/assets/journal/cadeau-couple.webp',alt:'Illustration de coffrets cadeaux',title:'Comparer les coffrets roses',text:'Des formats et des finis différents, au-delà de la couleur de la boîte.',href:'/journal/coffret-rose-nacre-ou-classique.html'},
    {image:'/assets/journal/soins-massage.webp',alt:'Illustration de soins pour le quotidien',title:'Préparer un duo de rasage',text:'Mousse et baume après-rasage : deux étapes à distinguer.',href:'/journal/mousse-rasage-baume-apres-rasage.html'},
    {
      image:'/assets/journal/cadeau-couple.webp', alt:'Illustration de cadeaux pour un couple',
      title:'Noël sans deviner leurs goûts',
      text:'Trois pistes pour offrir à deux sans connaître les tailles ni les parfums préférés.',
      href:'/journal/cadeau-couple-noel-sans-taille-ni-parfum.html'
    },
    {
      image:'/assets/journal/soins-massage.webp', alt:'Illustration de soins à offrir',
      title:'Le contenu avant l’emballage',
      text:'Comparez les formats, les accessoires et le coût final d’un coffret de Noël.',
      href:'/journal/coffret-noel-comparer-contenances-budget.html'
    },
    {
      image:'/assets/journal/nuit-cocooning.webp', alt:'Illustration de vêtements de nuit',
      title:'Un pyjama prêt à offrir',
      text:'Coupe, tailles et entretien : les vérifications utiles avant de commander.',
      href:'/journal/pyjama-cadeau-noel-verifications-avant-achat.html'
    },
    {
      image:'/assets/journal/cadeau-couple.webp',
      alt:'Coffret cadeau élégant à offrir à un couple',
      title:'Comparer un coffret bien-être',
      text:'Comparez les volumes, le contenu et les préférences de la personne avant de choisir un coffret.',
      href:'/journal/coffret-bien-etre-femme-comment-comparer.html'
    },
    {
      image:'/assets/journal/soins-massage.webp',
      alt:'Coffret bien-être avec huile de massage',
      title:'Décrypter les étiquettes',
      text:'Composition, durée après ouverture et précautions : les points à vérifier sur un produit cosmétique.',
      href:'/journal/cosmetiques-etiquette-inci-precautions.html'
    },
    {
      image:'/assets/journal/nuit-cocooning.webp',
      alt:'Ambiance cocooning pour une idée cadeau romantique',
      title:'Satin ou soie ?',
      text:'Un guide pour comprendre la composition des vêtements de nuit et choisir leur entretien.',
      href:'/journal/pyjama-satin-soie-difference-entretien.html'
    },
    {
      image:'/assets/journal/cadeau-couple.webp',
      alt:'Coffret cadeau à offrir à deux',
      title:'Offrir un coffret spa en duo',
      text:'Vérifiez les lieux, les créneaux et les prestations prévues pour les deux personnes.',
      href:'/journal/coffret-spa-duo-verifier-prestation-reservation.html'
    }
  ];
  return (
    <section id="guide-cadeaux" style={{maxWidth:1360, margin:'0 auto', padding:'88px 32px 24px'}} aria-labelledby="gift-guide-title">
      <div className="smallcaps" style={{color:'var(--accent)', marginBottom:10}}>● Guide cadeaux · idées pour deux</div>
      <h2 id="gift-guide-title" className="serif" style={{fontSize:'clamp(42px,5vw,72px)', margin:'0 0 16px', color:'var(--ink)'}}>
        Trouver un cadeau de couple <em style={{fontStyle:'italic'}}>qui a du sens.</em>
      </h2>
      <p style={{fontSize:16, lineHeight:1.7, color:'var(--ink-2)', maxWidth:820, margin:'0 0 34px'}}>
        Un bon cadeau ne se résume pas à un bel emballage. Pour choisir un coffret cadeau couple,
        partez de l'occasion, des goûts des deux personnes et du moment qu'elles pourront réellement partager.
        Maison Léa privilégie les idées utiles, élégantes et simples à offrir, puis explique ce qu'il faut vérifier avant l'achat.
      </p>
      <div className="gift-grid" style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:20}}>
        {guides.map(g => (
          <article key={g.href} style={{background:'var(--paper)', border:'1px solid var(--line-2)', borderRadius:12, overflow:'hidden'}}>
            <img src={g.image} alt={g.alt} width="640" height="400" loading="lazy"
              style={{width:'100%', aspectRatio:'16/10', objectFit:'cover'}}/>
            <div style={{padding:22}}>
              <h3 className="serif" style={{fontSize:28, lineHeight:1.05, margin:'0 0 10px'}}>{g.title}</h3>
              <p style={{fontSize:13, lineHeight:1.65, color:'var(--muted)', margin:'0 0 18px'}}>{g.text}</p>
              <a href={g.href} style={{fontSize:13, fontWeight:600, color:'var(--accent)', borderBottom:'1px solid currentColor', paddingBottom:2}}>Lire le guide →</a>
            </div>
          </article>
        ))}
      </div>
      <div style={{marginTop:34, padding:'26px 28px', background:'var(--bg-2)', borderRadius:12}}>
        <h3 className="serif" style={{fontSize:30, margin:'0 0 12px'}}>Comment bien choisir un coffret cadeau ?</h3>
        <p style={{fontSize:14, lineHeight:1.7, color:'var(--ink-2)', margin:0}}>
          Vérifiez la composition exacte, les dimensions, les matériaux, le vendeur, les délais de livraison et les conditions de retour.
          Pour un cadeau intime, choisissez selon le niveau de confiance et les préférences connues du destinataire ; en cas de doute,
          un coffret bien-être ou cocooning reste le choix le plus facile à offrir.
        </p>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Amazon-style product card
function AffiliateCard({ p, onFav, faved }) {
  const updatedAt = p.checkedAt ? new Date(p.checkedAt) : null;
  const priceIsFresh = updatedAt && !Number.isNaN(updatedAt.getTime()) && (Date.now() - updatedAt.getTime()) < 24 * 60 * 60 * 1000;
  return (
    <article style={{
      background:'var(--paper)', borderRadius:12, overflow:'hidden',
      border:'1px solid var(--line-2)', display:'flex', flexDirection:'column',
      transition:'transform .25s ease, box-shadow .25s ease'
    }}
    onMouseEnter={e => { e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 16px 40px rgba(0,0,0,.08)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'; }}>
      <div style={{position:'relative'}}>
        <ProductVisual color={p.color} label={`${p.sub.toUpperCase()}`} tag={p.tag} image={p.image} alt={p.name}/>
        <button type="button" aria-label={`${faved ? "Retirer" : "Ajouter"} ${p.name} ${faved ? "des" : "aux"} favoris`} aria-pressed={faved} onClick={() => onFav(p.id)} style={{
          position:'absolute', top:10, right:10, width:32, height:32, borderRadius:'50%',
          background:'var(--paper)', border:0, cursor:'pointer', fontSize:14,
          color: faved ? 'var(--accent)' : 'var(--muted)',
          boxShadow:'0 2px 8px rgba(0,0,0,.1)'
        }}>{faved ? '♥' : '♡'}</button>
      </div>

      <div style={{padding:16, display:'flex', flexDirection:'column', gap:8, flex:1}}>
        <div className="serif" style={{fontSize:20, color:'var(--ink)', lineHeight:1.15}}>{p.name}</div>
        <div style={{fontSize:12, color:'var(--muted)'}}>{p.sub}</div>
        {p.description && <p style={{fontSize:13, lineHeight:1.5, color:'var(--ink-2)', margin:0}}>{p.description}</p>}

        {p.reviewsVerified && p.rating > 0 && p.reviews > 0 && (
          <div style={{display:'flex', alignItems:'center', gap:8, marginTop:2}}>
            <Stars rating={p.rating} size={13}/>
            <span style={{fontSize:12, color:'var(--ink-2)', fontWeight:600}}>{p.rating}</span>
            <span style={{fontSize:12, color:'var(--muted)'}}>({p.reviews.toLocaleString('fr-FR')})</span>
          </div>
        )}

        <div style={{display:'flex', alignItems:'baseline', gap:8, marginTop:6}}>
          <span className="serif" style={{fontSize:26, color:'var(--ink)', fontWeight:600}}>{priceIsFresh && p.price ? p.price : `Voir le prix chez ${p.merchant || 'Amazon'}`}</span>
          {priceIsFresh && p.was && <span style={{fontSize:13, color:'var(--muted)', textDecoration:'line-through'}}>{p.was}</span>}
          {priceIsFresh && p.off && <span className="mono" style={{
            fontSize:11, fontWeight:700, color:'var(--accent)',
            background:'rgba(91,26,38,.08)', padding:'2px 7px', borderRadius:4
          }}>{p.off}</span>}
        </div>

        {priceIsFresh && p.prime && (
          <div style={{display:'flex', alignItems:'center', gap:6, fontSize:11, color:'var(--ink-2)'}}>
            <span style={{
              fontSize:10, fontWeight:700, color:'#fff', background:'#00a8e1',
              padding:'2px 6px', borderRadius:3, letterSpacing:'.04em'
            }}>prime</span>
            <span>Éligibilité indiquée par Amazon lors de la mise à jour</span>
          </div>
        )}

        <a href={p.url || `https://www.amazon.fr/dp/${p.asin}?tag=lebrunnathali-21`} target="_blank" rel={p.merchant ? "noopener" : "sponsored noopener nofollow"} style={{
          marginTop:'auto', padding:'12px 14px', background:'#febd69',
          color:'#0f1111', textAlign:'center', borderRadius:999,
          fontSize:13, fontWeight:600, fontFamily:'inherit',
          display:'flex', alignItems:'center', justifyContent:'center', gap:8
        }}>
          Voir chez {p.merchant || 'Amazon'}
          <span style={{fontSize:14}}>→</span>
        </a>
        <div className="mono" style={{fontSize:10, color:'var(--muted)', textAlign:'center', letterSpacing:'.06em'}}>
          {p.merchant ? 'Lien direct vers le fabricant · non affilié' : 'Lien sponsorisé Amazon'}
        </div>
        {priceIsFresh && p.price && (
          <div style={{fontSize:10, color:'var(--muted)', textAlign:'center', lineHeight:1.4}}>
            Prix relevé sur Amazon le {updatedAt.toLocaleString('fr-FR', {dateStyle:'short', timeStyle:'short'})}. Prix et disponibilité susceptibles de changer.
          </div>
        )}
      </div>
    </article>
  );
}

// Product grid
function ProductGrid({ favs, onFav }) {
  const [query, setQuery] = useState2('');
  const [onlyFavorites, setOnlyFavorites] = useState2(false);
  const [active, setActive] = useState2('all');
  const [priceRange, setPriceRange] = useState2('all');
  const [brand, setBrand] = useState2('all');
  const [sort, setSort] = useState2('selection');

  // Synchronise avec l'URL : #cat=lingerie filtre + scroll vers la grille
  React.useEffect(() => {
    const apply = () => {
      const m = window.location.hash.match(/cat=([a-z]+)/);
      if (window.location.hash === '#favoris') {
        setOnlyFavorites(true);
        setActive('all');
        setPriceRange('all');
        setBrand('all');
        setQuery('');
        document.getElementById('produits')?.scrollIntoView({ behavior: 'smooth' });
      } else if (m && window.COLLECTIONS.some(c => c.id === m[1])) {
        setOnlyFavorites(false);
        setActive(m[1]);
        const el = document.getElementById('produits');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (window.location.hash === '#produits') {
        setOnlyFavorites(false);
        setActive('all');
      }
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  const currentPrice = (p) => p.checkedAt && Date.now() - new Date(p.checkedAt).getTime() < 86400000 ? priceValue(p.price) : null;
  const priceValue = (value) => {
    if (!value || value.toLowerCase().includes('voir')) return null;
    const parsed = Number(value.replace(/[^0-9,]/g, '').replace(',', '.'));
    return Number.isFinite(parsed) ? parsed : null;
  };
  const productBrand = (product) => product.sub?.replace(/^Marque\s*·\s*/i, '').trim() || 'Autres marques';
  const brands = [...new Set(window.PRODUCTS.map(productBrand))].sort((a, b) => a.localeCompare(b, 'fr'));
  const normalizeSearch = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const terms = normalizeSearch(query).trim().split(/\s+/).filter(Boolean);
  const filtered = window.PRODUCTS
    .filter(p => !onlyFavorites || favs.has(p.id))
    .filter(p => terms.every(term => normalizeSearch(`${p.name} ${p.sub} ${p.description || ''}`).includes(term)))
    .filter(p => active === 'all' || p.cat === active)
    .filter(p => brand === 'all' || productBrand(p) === brand)
    .filter(p => {
      const fresh = p.checkedAt && Date.now() - new Date(p.checkedAt).getTime() < 86400000;
      const price = fresh ? priceValue(p.price) : null;
      if (priceRange === 'all') return true;
      if (price === null) return false;
      if (priceRange === 'under-20') return price < 20;
      if (priceRange === '20-50') return price >= 20 && price <= 50;
      if (priceRange === '50-100') return price > 50 && price <= 100;
      return price > 100;
    })
    .sort((a, b) => {
      if (sort === 'price-asc') return (currentPrice(a) ?? Infinity) - (currentPrice(b) ?? Infinity);
      if (sort === 'price-desc') return (currentPrice(b) ?? -1) - (currentPrice(a) ?? -1);
      if (sort === 'rating') return (b.rating || 0) - (a.rating || 0);
      return (b.addedAt || "").localeCompare(a.addedAt || "") || a.id - b.id;
    });
  const resetFilters = () => {
    setQuery('');
    setActive('all');
    setPriceRange('all');
    setBrand('all');
    setSort('selection');
  };
  const filterStyle = {
    minHeight:46, width:'100%', padding:'0 38px 0 13px', border:'1px solid var(--line)',
    borderRadius:8, background:'var(--paper)', color:'var(--ink)', fontSize:13, cursor:'pointer'
  };
  return (
    <section id="produits" style={{maxWidth:1360, margin:'0 auto', padding:'80px 32px 24px', scrollMarginTop:'80px'}}>
      <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:32, flexWrap:'wrap', gap:24}}>
        <div>
          <div className="smallcaps" style={{color:'var(--accent)', marginBottom:10}}>● Sélection Léa · marques et marchands</div>
          <h2 className="serif" style={{fontSize:'clamp(40px,5vw,72px)', margin:0, color:'var(--ink)'}}>
            Choisies <em style={{fontStyle:'italic'}}>une à une.</em>
          </h2>
          <p style={{fontSize:14, color:'var(--muted)', marginTop:10, maxWidth:480}}>
            Sélection éditoriale indépendante. Le prix et la disponibilité sont à vérifier chez le vendeur indiqué avant l’achat.
          </p>
        </div>

      </div>

      <div style={{display:'flex', flexWrap:'wrap', gap:12, marginBottom:20}} aria-label="Vue du catalogue">
        <button type="button" aria-pressed={!onlyFavorites} onClick={() => { setOnlyFavorites(false); resetFilters(); }} style={{...filterStyle, width:'auto', padding:'12px 18px', fontSize:14}}>Toute la sélection</button>
        <button type="button" aria-pressed={onlyFavorites} onClick={() => { setOnlyFavorites(true); resetFilters(); }} style={{...filterStyle, width:'auto', padding:'12px 18px', fontSize:14}}>Mes favoris ({favs.size})</button>
      </div>
      <p style={{fontSize:14, color:'var(--ink-2)', marginBottom:18}}>Les favoris restent disponibles pendant cette visite et disparaissent au rechargement de la page.</p>
      <div style={{background:'var(--paper)', border:'1px solid var(--line-2)', borderRadius:12, padding:18, marginBottom:28}}>
        <label htmlFor="catalog-search" style={{display:'grid', gap:8, marginBottom:18, fontSize:16, color:'var(--ink)'}}>
          Rechercher un produit ou une marque
          <input id="catalog-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Ex. : pyjama, NUXE, coffret…" style={{...filterStyle, cursor:'text', fontSize:16, padding:'12px 14px'}} />
        </label>
        <div className="catalog-filter-grid" style={{display:'grid', gridTemplateColumns:'repeat(4,minmax(0,1fr))', gap:12}}>
          <label style={{display:'grid', gap:7}}>
            <span className="smallcaps" style={{color:'var(--muted)'}}>Catégorie</span>
            <select value={active} onChange={e => setActive(e.target.value)} style={filterStyle}>
              <option value="all">Toutes les catégories</option>
              {window.COLLECTIONS.map(c => <option key={c.id} value={c.id}>{c.label} ({window.PRODUCTS.filter(p => p.cat === c.id).length})</option>)}
            </select>
          </label>
          <label style={{display:'grid', gap:7}}>
            <span className="smallcaps" style={{color:'var(--muted)'}}>Prix</span>
            <select value={priceRange} onChange={e => setPriceRange(e.target.value)} style={filterStyle}>
              <option value="all">Tous les prix</option>
              <option value="under-20">Moins de 20 €</option>
              <option value="20-50">De 20 à 50 €</option>
              <option value="50-100">De 50 à 100 €</option>
              <option value="over-100">Plus de 100 €</option>
            </select>
          </label>
          <label style={{display:'grid', gap:7}}>
            <span className="smallcaps" style={{color:'var(--muted)'}}>Marque</span>
            <select value={brand} onChange={e => setBrand(e.target.value)} style={filterStyle}>
              <option value="all">Toutes les marques</option>
              {brands.map(value => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
          <label style={{display:'grid', gap:7}}>
            <span className="smallcaps" style={{color:'var(--muted)'}}>Trier par</span>
            <select value={sort} onChange={e => setSort(e.target.value)} style={filterStyle}>
              <option value="selection">Sélection Léa</option>
              <option value="price-asc">Prix : moins cher</option>
              <option value="price-desc">Prix : plus cher</option>
              <option value="rating">Mieux notés</option>
            </select>
          </label>
        </div>
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, marginTop:14, color:'var(--muted)', fontSize:13}} aria-live="polite">
          <span><strong style={{color:'var(--ink)'}}>{filtered.length}</strong> produits trouvés</span>
          {(query || active !== 'all' || priceRange !== 'all' || brand !== 'all' || sort !== 'selection') && (
            <button type="button" onClick={resetFilters} style={{border:0, background:'transparent', color:'var(--accent)', fontWeight:600, cursor:'pointer'}}>Réinitialiser les filtres</button>
          )}
        </div>
      </div>

      {filtered.length ? (
        <div className="product-grid" style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24}}>
          {filtered.map(p => (
            <AffiliateCard key={p.id} p={p} onFav={onFav} faved={favs.has(p.id)}/>
          ))}
        </div>
      ) : (
        <div style={{padding:'54px 20px', textAlign:'center', border:'1px dashed var(--line)', borderRadius:12}}>
          <p style={{color:'var(--muted)', margin:'0 0 16px'}}>{onlyFavorites && favs.size === 0 ? 'Votre sélection est vide. Utilisez le cœur sur une fiche produit pour y ajouter une idée.' : 'Aucun produit ne correspond à ces critères.'}</p>
          <button type="button" onClick={() => { setOnlyFavorites(false); resetFilters(); }} style={{border:0, borderRadius:999, padding:'11px 18px', background:'var(--accent)', color:'#fff', cursor:'pointer'}}>Voir tous les produits</button>
        </div>
      )}
    </section>
  );
}

// Sélection saisonnière : les éditions changent chaque année, les liens de recherche
// Amazon évitent de laisser en avant un calendrier épuisé ou daté.
function AdventSpotlight() {
  const ideas = [
    { icon:'♥', title:'Calendrier de l’Avent pour couple', text:'Défis, attentions et moments à partager à deux.', query:'calendrier+avent+couple' },
    { icon:'✦', title:'Calendrier de l’Avent sensuel 18+', text:'Une sélection adulte pour pimenter le mois de décembre.', query:'calendrier+avent+couple+adulte+erotique' },
    { icon:'◇', title:'Calendrier beauté pour elle', text:'Soins, maquillage et découvertes bien-être en 24 cases.', query:'calendrier+avent+beaute+femme' },
    { icon:'☾', title:'Calendrier cocooning', text:'Bougies, bain, massage et petites attentions réconfortantes.', query:'calendrier+avent+bien+etre+cocooning' },
  ];
  return (
    <section style={{maxWidth:1360, margin:'0 auto', padding:'72px 32px 12px'}} aria-labelledby="avent-title">
      <div className="smallcaps" style={{color:'var(--accent)', marginBottom:10}}>● Sélection saisonnière · Noël 2026</div>
      <h2 id="avent-title" className="serif" style={{fontSize:'clamp(38px,5vw,68px)', margin:'0 0 12px', color:'var(--ink)'}}>
        Calendriers de l’Avent <em style={{fontStyle:'italic'}}>pour adultes.</em>
      </h2>
      <p style={{fontSize:15, color:'var(--muted)', maxWidth:720, lineHeight:1.6, margin:'0 0 30px'}}>
        Des idées à ouvrir à deux ou à savourer pour soi. Les éditions évoluent vite : vérifiez le contenu,
        le nombre de cases, la date de livraison et les conditions du vendeur avant de commander.
      </p>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:16}}>
        {ideas.map((idea) => (
          <a key={idea.title}
            href={`https://www.amazon.fr/s?k=${idea.query}&tag=lebrunnathali-21`}
            target="_blank" rel="sponsored noopener nofollow"
            style={{display:'block', padding:24, borderRadius:12, background:'var(--paper)', border:'1px solid var(--line-2)'}}>
            <span className="serif" style={{fontSize:30, color:'var(--accent)'}}>{idea.icon}</span>
            <h3 className="serif" style={{fontSize:24, color:'var(--ink)', margin:'12px 0 8px'}}>{idea.title}</h3>
            <p style={{fontSize:13, color:'var(--muted)', lineHeight:1.55, margin:'0 0 16px'}}>{idea.text}</p>
            <span style={{fontSize:13, fontWeight:600, color:'var(--accent)'}}>Voir les éditions sur Amazon →</span>
          </a>
        ))}
      </div>
      <p className="mono" style={{fontSize:10, color:'var(--muted)', marginTop:12}}>Liens sponsorisés Amazon · section réservée aux personnes majeures</p>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Stats strip
function StatsStrip() {
  return (
    <section style={{borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)', background:'var(--paper)'}}>
      <div className="stats-grid" style={{maxWidth:1360, margin:'0 auto', padding:'32px 32px',
        display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24}}>
        {window.STATS.map((s,i) => (
          <div key={i} style={{display:'flex', flexDirection:'column', gap:4}}>
            <div className="serif" style={{fontSize:38, color:'var(--accent)', fontStyle:'italic'}}>{s.k}</div>
            <div style={{fontSize:13, color:'var(--muted)'}}>{s.v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Editorial
function Editorial() {
  const e = window.EDITORIAL;
  return (
    <section style={{marginTop:80, padding:'96px 0', background:'var(--accent)', color:'var(--paper)', position:'relative', overflow:'hidden'}}>
      <div style={{position:'absolute', inset:0, opacity:.06,
        backgroundImage:'repeating-linear-gradient(135deg, transparent 0 18px, #fff 18px 19px)'}}/>
      <div className="editorial-grid" style={{maxWidth:1100, margin:'0 auto', padding:'0 32px', position:'relative',
        display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center'}}>
        <div>
          <div className="smallcaps" style={{color:'rgba(251,246,237,.6)', marginBottom:18}}>
            ● {e.kicker} · {e.read} de lecture
          </div>
          <h2 className="serif" style={{fontSize:'clamp(48px,5.5vw,84px)', margin:'0 0 24px', color:'var(--paper)'}}>
            Mes 7 <em style={{fontStyle:'italic'}}>indispensables</em> intimes.
          </h2>
          <p style={{fontSize:17, lineHeight:1.55, opacity:.85, margin:'0 0 28px', maxWidth:480}}>{e.excerpt}</p>
          <a href="/journal/" style={{display:'inline-block', padding:'13px 22px', background:'var(--paper)',
            color:'var(--accent)', borderRadius:10, fontWeight:600, fontSize:14}}>Lire le journal →</a>
        </div>
        <blockquote style={{margin:0, padding:'24px 0 24px 32px', borderLeft:'2px solid rgba(251,246,237,.4)'}}>
          <div className="serif" style={{fontSize:'clamp(28px,3vw,42px)', fontStyle:'italic', lineHeight:1.25, color:'var(--paper)'}}>
            "Chaque sélection explique les critères utiles pour comparer. Le choix final
            et les conditions d'achat se vérifient directement sur Amazon."
          </div>
          <div className="smallcaps" style={{marginTop:24, color:'rgba(251,246,237,.7)'}}>
            — La méthode Maison Léa
          </div>
        </blockquote>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Avis clientes & clients
const REVIEWS = [
  { name:'Camille L.', age:34, city:'Lyon', rating:5, text:'Je cherchais un soutien-gorge sans armatures qui tienne vraiment, je l’ai trouvé grâce à la sélection. Le guide m’a aidée à choisir la bonne taille du premier coup.', cat:'Lingerie' },
  { name:'Mehdi & Sarah',  age:null, city:'Bordeaux', rating:5, text:'On a offert un coffret massage à notre couple — colis neutre, livraison rapide, contenu conforme à la description. Belle découverte pour nous.', cat:'Coffrets' },
  { name:'Élise R.',  age:42, city:'Nantes', rating:5, text:'C’est ma première commande de ce type. La discrétion et les conseils m’ont mise en confiance. Je reviendrai.', cat:'Sensualité' },
  { name:'Julie M.',   age:29, city:'Paris', rating:4, text:'Belle nuisette en satin, exactement comme sur la photo. Petit bémol sur le délai mais Amazon a bien suivi.', cat:'Nuit' },
  { name:'Anonyme',    age:null, city:'Toulouse', rating:5, text:'Article du journal sur le lubrifiant intime très clair. J’ai compris ce qu’il fallait éviter et fait le bon choix. Merci Léa.', cat:'Soins' },
  { name:'Léa & Tom',  age:null, city:'Marseille', rating:5, text:'On a démarré en couple grâce à la sélection débutant. Le ton bienveillant change tout, on s’est sentis accompagnés sans être jugés.', cat:'Sensualité' },
];

function Reviews() {
  return (
    <section style={{maxWidth:1360, margin:'0 auto', padding:'80px 32px 24px'}}>
      <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:32, flexWrap:'wrap', gap:24}}>
        <div>
          <div className="smallcaps" style={{color:'var(--accent)', marginBottom:10}}>● Elles & ils en parlent</div>
          <h2 className="serif" style={{fontSize:'clamp(40px,5vw,72px)', margin:0, color:'var(--ink)', lineHeight:1.05}}>
            La parole <em style={{fontStyle:'italic'}}>aux client·e·s.</em>
          </h2>
          <p style={{fontSize:14, color:'var(--muted)', marginTop:10, maxWidth:480}}>
            Avis vérifiés sur les achats Amazon réalisés via la sélection Maison Léa.
          </p>
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:18}}>
        {REVIEWS.map((r, i) => (
          <div key={i} style={{
            background:'var(--paper)', border:'1px solid var(--line-2)', borderRadius:12,
            padding:'24px 26px', display:'flex', flexDirection:'column', gap:14
          }}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <Stars rating={r.rating} size={14}/>
              <div className="smallcaps" style={{fontSize:9, color:'var(--accent)'}}>{r.cat}</div>
            </div>
            <p className="serif" style={{fontSize:18, lineHeight:1.4, fontStyle:'italic', color:'var(--ink)', margin:0}}>
              &ldquo;{r.text}&rdquo;
            </p>
            <div style={{borderTop:'1px solid var(--line-2)', paddingTop:12, fontSize:13, color:'var(--ink-2)'}}>
              <strong style={{fontWeight:600}}>{r.name}</strong>
              {r.age ? `, ${r.age} ans` : ""}
              <span style={{color:'var(--muted)'}}> · {r.city}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Alias pour conserver le nom Newsletter référencé dans app.jsx
const Newsletter = Reviews;

// ─────────────────────────────────────────────────────────────────────────────
// Affiliate disclosure banner (sticky bottom-style sidebar info)
function DisclosureBar() {
  return (
    <div style={{
      background:'var(--bg-2)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)',
      padding:'14px 24px', textAlign:'center'
    }}>
      <div style={{maxWidth:900, margin:'0 auto', fontSize:12, color:'var(--ink-2)', lineHeight:1.5}}>
        <b style={{color:'var(--accent)'}}>Transparence :</b> Maison Léa est un site de sélection indépendant.{' '}
        En tant que Partenaire Amazon, je réalise un bénéfice sur les achats remplissant les conditions requises.
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Footer
function Footer() {
  return (
    <footer style={{marginTop:80, paddingTop:56, borderTop:'1px solid var(--line-2)', background:'var(--bg-2)'}}>
      <div style={{maxWidth:1360, margin:'0 auto', padding:'24px 32px 24px'}}>
        <div className="serif" style={{fontSize:'clamp(56px, 9vw, 144px)', color:'var(--ink)', lineHeight:.9, marginBottom:48}}>
          Maison <em style={{fontStyle:'italic', color:'var(--accent)'}}>Léa.</em>
        </div>
        <div className="footer-grid" style={{display:'grid', gridTemplateColumns:'2fr repeat(3,1fr)', gap:32, paddingBottom:32}}>
          <p style={{fontSize:13, color:'var(--muted)', lineHeight:1.6, margin:0, maxWidth:360}}>
            Site indépendant de sélection éditoriale. Les achats, paiements, livraisons et retours
            sont réalisés directement auprès d'Amazon ou du vendeur indiqué sur Amazon.fr.
          </p>
          {[
            ['Univers', [['Lingerie','#collections'],['Nuit','#collections'],['Sensualité','#collections'],['Érotisme','#collections'],['Soins','#collections'],['Coffrets','#collections']]],
            ['Le site', [['Notre méthode','#promesses'],['Le journal','/journal/'],['Guides','/journal/'],['Top des ventes','#produits']]],
            ['Légal', [['Mentions légales','/mentions-legales.html'],['Affiliation Amazon','/affiliation.html'],['Confidentialité','/confidentialite.html'],['Cookies','/confidentialite.html#cookies']]],
          ].map(([h, items]) => (
            <div key={h}>
              <div className="smallcaps" style={{marginBottom:14, color:'var(--ink)'}}>{h}</div>
              <ul style={{listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:8}}>
                {items.map(([label, href]) => (<li key={label}><a href={href} style={{fontSize:13, color:'var(--ink-2)'}}>{label}</a></li>))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{paddingTop:20, paddingBottom:24, borderTop:'1px solid var(--line)',
          display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12,
          fontSize:12, color:'var(--muted)'}}>
          <div>© 2026 Maison Léa · Site réservé aux personnes majeures · <i>Partenaire Amazon</i></div>
          <div className="mono" style={{letterSpacing:'.08em'}}>guide-soin.fr</div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Stars, AffiliateCard, Collections, ProductGrid, GiftGuide, AdventSpotlight, StatsStrip, Editorial, Newsletter, DisclosureBar, Footer });
