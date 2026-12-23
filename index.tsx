import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown, MapPin, Flower2, Heart, Sprout } from "lucide-react";
import flowers from "@/assets/studio-flowers.webp.asset.json";
import originalLogo from "@/assets/original-logo-hq.png.asset.json";
import wordmark from "@/assets/wordmark-hq.png.asset.json";
import symbol from "@/assets/symbol-hq.png.asset.json";

const mapUrl = "https://yandex.ru/maps/org/bere_zka/98325933562/";
import roses from "@/assets/red-roses.webp.asset.json";
import whiteFlowers from "@/assets/white-flowers.webp.asset.json";
import selection from "@/assets/flower-selection.webp.asset.json";

const description = "BERE:ZKA — флористика в Липецке. Цветы для больших чувств и маленьких поводов. Ждём вас на улице Замятина, 3.";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "BERE:ZKA — цветы с чувством · Липецк" },
    { name: "description", content: description },
    { property: "og:title", content: "BERE:ZKA — цветы с чувством" },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  return (
    <div className="flower-site" id="top">
      <header className="site-header page-width">
        <a className="brand" href="#top" aria-label="BERE:ZKA — на главную">
          <img src={symbol.url} alt="" className="brand-symbol" />
          <span><img src={wordmark.url} alt="BERE:ZKA" className="brand-wordmark" /><span className="brand-caption">ФЛОРИСТИКА · ЛИПЕЦК</span></span>
        </a>
        <nav aria-label="Главная навигация">
          <a href="#about">О нас</a>
          <a href="#flowers">Наши цветы</a>
          <a href="#contacts">Как нас найти <ArrowUpRight size={15} /></a>
        </nav>
        <a className="header-note" href="tel:+79803577570"><span className="status-dot" /> +7 (980) 357-75-70</a>
      </header>
      <main>
        <section className="hero page-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="small-line" /> ЦВЕТОЧНАЯ СТУДИЯ BERE:ZKA</div>
            <h1 id="hero-title">Для больших<br />чувств и <em>маленьких</em><br />поводов.</h1>
            <p className="hero-description">Иногда всё, что хочется сказать,<br className="desktop-break" /> помещается в одном букете.</p>
            <a className="primary-link" href="#contacts">За цветами к нам <ArrowUpRight size={20} strokeWidth={1.5} /></a>
            <a className="hero-location" href={mapUrl} target="_blank" rel="noopener noreferrer"><MapPin size={17} strokeWidth={1.5} /><span>Липецк, ул. Замятина, 3</span></a>
            <a href="#about" className="scroll-note"><ArrowDown size={16} /> Немного о нас</a>
          </div>
          <div className="hero-visual">
            <div className="photo-outline" />
            <img className="hero-photo" src={flowers.url} alt="Розы, хризантемы и другие цветы в магазине BERE:ZKA" fetchPriority="high" />
            <div className="photo-label"><Flower2 size={29} strokeWidth={1} /><span>Каждый цветок —<br /><em>маленькое признание.</em></span></div>
            <span className="photo-side-note">СОБРАНО С ЛЮБОВЬЮ, ПОДАРЕНО ОТ ДУШИ</span>
            <div className="photo-caption"><span>ЦВЕТЫ В НАШЕЙ СТУДИИ</span><span>ЛИПЕЦК / BERE:ZKA</span></div>
          </div>
        </section>
        <section className="about page-width" id="about" aria-labelledby="about-title">
          <div className="section-heading"><span className="eyebrow">НАША ФИЛОСОФИЯ</span><span className="section-number">01 / О НАС</span></div>
          <div className="about-intro"><h2 id="about-title">Не просто цветы.<br /><em>Ваши чувства.</em></h2><p>«Спасибо», «люблю», «просто так» — у цветов свой язык.<br className="desktop-break" /> В BERE:ZKA мы помогаем найти именно те,<br className="desktop-break" /> которые скажут самое важное за вас.</p></div>
          <div className="values">
            <article><Sprout size={26} strokeWidth={1.2} /><h3>Красота в деталях</h3><p>От первого цветка до последнего штриха — всё складывается в настроение.</p></article>
            <article><Flower2 size={26} strokeWidth={1.2} /><h3>Для вашего повода</h3><p>Большое событие или обычный вторник. Для цветов не нужен особый день.</p></article>
            <article><Heart size={26} strokeWidth={1.2} /><h3>С человеческим теплом</h3><p>Загляните, расскажите свою историю — вместе найдём её цветочное продолжение.</p></article>
          </div>
        </section>
        <section className="gallery page-width" id="flowers" aria-labelledby="flowers-title">
          <div className="gallery-heading"><h2 id="flowers-title">Из нашей студии <em>с любовью.</em></h2><span className="eyebrow">НАШИ ЦВЕТЫ</span></div>
          <div className="gallery-grid"><figure><img src={roses.url} alt="Красные розы в BERE:ZKA" loading="lazy" /><figcaption>Когда хочется сказать «люблю»</figcaption></figure><figure><img src={whiteFlowers.url} alt="Белые розы и хризантемы в цветочном магазине" loading="lazy" /><figcaption>Нежность без лишних слов</figcaption></figure><figure><img src={selection.url} alt="Разноцветные цветы в студии BERE:ZKA" loading="lazy" /><figcaption>Маленький повод для радости</figcaption></figure></div>
        </section>
        <section className="contacts" id="contacts" aria-labelledby="contacts-title">
          <div className="contact-inner page-width">
            <div className="contact-brand"><img src={originalLogo.url} alt="Оригинальный логотип BERE:ZKA: зелёный цветок и название студии" loading="lazy" /><span>МЕСТО, ГДЕ РОЖДАЮТСЯ БУКЕТЫ</span></div>
            <div className="contact-copy"><span className="eyebrow">ЖДЁМ ВАС В ГОСТИ</span><h2 id="contacts-title">Цветы ближе,<br /><em>чем кажется.</em></h2><p className="contact-address">Липецк, ул. Замятина, 3</p><a className="contact-phone" href="tel:+79803577570">+7 (980) 357-75-70 <ArrowUpRight size={16} /></a><p className="contact-hours">Ежедневно · 10:00–20:00</p><p className="contact-description">Приходите за букетом, вдохновением<br />или просто хорошим настроением.</p><a className="map-link" href={mapUrl} target="_blank" rel="noopener noreferrer">Открыть в Яндекс Картах <ArrowUpRight size={20} /></a></div>
          </div>
        </section>
      </main>
      <footer className="site-footer page-width"><span>© BERE:ZKA · Флористика в Липецке</span><span>У каждого чувства есть свой цветок.</span><a href="#top">Наверх <ArrowUpRight size={15} /></a></footer>
    </div>
  );
}
