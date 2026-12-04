import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { api } from '@/lib/api';
import { ProductCard } from '@/components/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';

const img = (n: string) => `${import.meta.env.BASE_URL}images/products/${n}.jpg`;
const tiles: Record<string, string> = { blends: 'ras-el-hanout', whole: 'cinnamon-sticks', ground: 'turmeric-powder', peppers: 'aleppo-pepper', premium: 'saffron-threads' };

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'ar' ? 'ar' : 'en';
  const [featured, setFeatured] = useState<any[]>([]);
  const [cats, setCats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    Promise.all([api.products({ featured: '1', limit: '8' }), api.categories()])
      .then(([p, c]) => { setFeatured(p); setCats(c); })
      .finally(() => setLoading(false));
  }, []);
  return (
    <div>
      <section className="relative bg-[#2b1708] text-[#f6e9d8]">
        <div className="absolute inset-0 grid grid-cols-4 opacity-45">
          {['saffron-threads', 'turmeric-powder', 'green-cardamom', 'aleppo-pepper'].map(n => <img key={n} src={img(n)} alt="" className="w-full h-full object-cover" />)}
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-16 sm:py-28">
          <div className="max-w-xl bg-[#2b1708] border-2 border-[#f2a36b] p-7 sm:p-10 space-y-5">
            <p className="text-sm tracking-widest uppercase text-[#f2a36b]">{lang === 'ar' ? 'من السوق إلى مطبخك' : 'From the souk to your kitchen'}</p>
            <h1 className="text-4xl sm:text-5xl leading-tight">{t('hero.title')}</h1>
            <p className="text-[#e6d3bb]">{t('hero.sub')}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop" className="bg-primary text-primary-foreground px-6 py-3 font-semibold rounded-sm">{t('hero.cta')}</Link>
              <Link to="/shop?category=blends" className="border-2 border-[#f2a36b] text-[#f2a36b] px-6 py-3 font-semibold rounded-sm">{t('hero.secondary')}</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-3xl mb-6">{t('home.categories')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {cats.map(c => (
            <Link key={c.slug} to={'/shop?category=' + c.slug} className="group relative aspect-[4/5] overflow-hidden rounded-md border-2 border-foreground/80">
              <img src={img(tiles[c.slug] || 'sumac')} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-[#2b1708] text-[#f6e9d8] px-3 py-2 font-semibold">{c[`name_${lang}`]} <span className="text-xs opacity-70">({c.count})</span></div>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-secondary border-y-2 border-foreground/20">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-3xl mb-6">{t('home.featured')}</h2>
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="aspect-[3/4] rounded-md" />)}</div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">{featured.map(p => <ProductCard key={p.id} p={p} />)}</div>
          )}
          <p className="text-xs text-muted-foreground mt-8">{lang === 'ar' ? 'متجر تجريبي بمنتجات وهمية.' : 'Sample store with fictional products.'}</p>
        </div>
      </section>
    </div>
  );
}
