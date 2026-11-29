import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const I = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85"
];

const S = [
  ["INTERIOR", "内装工事", "住宅・店舗の内装工事を中心に、快適で居心地のよい空間をつくります。"],
  ["RENOVATION", "リノベーション", "別荘・ホテルなどのリノベーションで、上質で快適な空間へと生まれ変わらせます。"],
  ["EXTERIOR", "エクステリア", "住宅・非住宅に付帯するエクステリア工事で、建物と調和した快適な外部空間をつくります。"]
];

function Header({ setPage }) {
  return (
    <header>
      <button className="brand" onClick={() => setPage("home")}>
        <img src="/logo.jpeg" />
        <b>共一合同会社<small>KYOICHI LLC</small></b>
      </button>
      <nav>
        {[
          ["home", "ホーム"],
          ["service", "事業内容"],
          ["works", "施工実績"],
          ["company", "会社概要"],
          ["contact", "お問い合わせ"]
        ].map(x => (
          <button key={x[0]} onClick={() => setPage(x[0])}>{x[1]}</button>
        ))}
      </nav>
    </header>
  );
}

const Title = ({ en, jp, sub }) => (
  <div className="title">
    <small>{en}</small>
    <h1>{jp}</h1>
    {sub && <p>{sub}</p>}
  </div>
);

function Cards() {
  return (
    <div className="cards">
      {S.map((s, i) => (
        <article className="card" key={s[0]}>
          <img src={I[i]} />
          <div className="num">0{i + 1} ─────</div>
          <small>{s[0]}</small>
          <h2>{s[1]}</h2>
          <p>{s[2]}</p>
        </article>
      ))}
    </div>
  );
}

function Home({ setPage }) {
  return (
    <>
      <section className="hero">
        <div>
          <small>KYOICHI LLC</small>
          <h1>空間に、<br />新たな価値を。</h1>
          <p>内装からリノベーション、エクステリアまで。<br />空間づくりをトータルでサポートします。</p>
        </div>
      </section>
      <section className="wrap">
        <Title en="SERVICE" jp="事業内容" />
        <Cards />
        <button className="more" onClick={() => setPage("service")}>事業内容を見る →</button>
      </section>
      <section className="dark">
        <small>VALUE</small>
        <h2>確かな技術で、<br />これからの暮らしをつくる。</h2>
      </section>
      <section className="wrap">
        <Title en="WORKS" jp="施工実績" />
        <WorksGrid />
        <button className="more" onClick={() => setPage("works")}>施工実績を見る →</button>
      </section>
    </>
  );
}

function Service() {
  return (
    <main className="wrap page">
      <Title en="SERVICE" jp="事業内容" sub="内装からリノベーション、エクステリアまで。空間づくりをトータルでサポートします。" />
      {S.map((s, i) => (
        <section className="detail" key={s[0]}>
          <img src={I[i]} />
          <div>
            <small>0{i + 1}　{s[0]}</small>
            <h2>{s[1]}</h2>
            <p>{s[2]}</p>
            <p>用途やご要望を丁寧に伺い、デザイン性と使いやすさのバランスを大切に施工します。</p>
          </div>
        </section>
      ))}
    </main>
  );
}

function WorksGrid() {
  return (
    <div className="comingSoon">
      <div className="comingSoonLine"></div>
      <small>OUR PROJECTS</small>
      <h2>COMING SOON</h2>
      <p>施工実績を順次公開予定です。</p>
      <div className="comingSoonLine"></div>
    </div>
  );
}

function Works() {
  return (
    <main className="wrap page">
      <Title en="WORKS" jp="施工実績" sub="施工実績を順次公開予定です。" />
      <WorksGrid />
    </main>
  );
}

function Company() {
  return (
    <main className="wrap page">
      <Title en="COMPANY" jp="会社概要" />
      <div className="company">
        <div>
          <h2>確かな施工で、<br />理想の空間を形に。</h2>
          <p>住宅・店舗の内装から、別荘・ホテルのリノベーション、エクステリアまで対応します。</p>
        </div>
        <dl>
          <dt>会社名</dt>
          <dd>共一合同会社</dd>
          <dt>代表者</dt>
          <dd>共田 要</dd>
          <dt>設立</dt>
          <dd>令和6年4月10日</dd>
          <dt>本社</dt>
          <dd>〒470-2337 愛知県知多郡武豊町字エケ屋敷23番地1</dd>
          <dt>豊明事務所</dt>
          <dd>〒470-1113 愛知県豊明市新田町錦4-14</dd>
          <dt>電話番号</dt>
          <dd>0562-85-1051</dd>
          <dt>事業内容</dt>
          <dd>
            住宅・店舗内装工事<br />
            別荘・ホテルのリノベーション事業<br />
            住宅・非住宅に付帯するエクステリア工事
          </dd>
          <dt>建設業許可</dt>
          <dd>愛知県知事許可（般-7）第85309</dd>
        </dl>
      </div>
    </main>
  );
}

function Contact() {
  return (
    <main className="wrap page">
      <Title
        en="CONTACT"
        jp="お問い合わせ"
        sub="ご相談・お見積りなど、お気軽にお問い合わせください。"
      />
      <div className="contact">
        <div>
          <h2>お電話でのお問い合わせ</h2>
          <a href="tel:0562851051">0562-85-1051</a>
        </div>

        <form
          action="https://formspree.io/f/xoedzpyw"
          method="POST"
        >
          <input
            type="hidden"
            name="_subject"
            value="【共一合同会社】ホームページからのお問い合わせ"
          />

          <label>
            お名前（必須）
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
            />
          </label>

          <label>
            メールアドレス（必須）
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
            />
          </label>

          <label>
            電話番号
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
            />
          </label>

          <label>
            お問い合わせ内容（必須）
            <textarea
              name="message"
              rows="7"
              required
            />
          </label>

          <button type="submit">送信する →</button>
        </form>
      </div>
    </main>
  );
}


const SEO = {
  home: {
    title: "共一合同会社｜愛知県の内装工事・リノベーション",
    description: "愛知県の共一合同会社。住宅・店舗の内装工事、別荘・ホテルのリノベーション、エクステリア工事まで、空間づくりをトータルでサポートします。"
  },
  service: {
    title: "事業内容｜内装工事・リノベーション・エクステリア｜共一合同会社",
    description: "共一合同会社の事業内容。住宅・店舗の内装工事、別荘・ホテルのリノベーション、住宅・非住宅のエクステリア工事に対応しています。"
  },
  works: {
    title: "施工実績｜共一合同会社",
    description: "共一合同会社の施工実績をご紹介します。住宅・店舗の内装工事、リノベーション、エクステリア工事の実績を順次公開予定です。"
  },
  company: {
    title: "会社概要｜共一合同会社｜愛知県知多郡武豊町",
    description: "愛知県知多郡武豊町に本社を構える共一合同会社の会社概要です。会社情報、所在地、代表者、事業内容、建設業許可をご紹介します。"
  },
  contact: {
    title: "お問い合わせ・お見積り相談｜共一合同会社",
    description: "共一合同会社へのお問い合わせはこちら。内装工事、リノベーション、エクステリア工事のご相談・お見積りを受け付けています。"
  }
};

function App() {
  const [page, setPage] = useState(location.hash.slice(1) || "home");

  useEffect(() => {
    const f = () => {
      setPage(location.hash.slice(1) || "home");
    };

    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);

  // ページごとのSEO設定
  useEffect(() => {
    const seo = SEO[page] || SEO.home;

    document.title = seo.title;

    let description = document.querySelector(
      'meta[name="description"]'
    );

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.setAttribute("content", seo.description);

    // SNS共有時のタイトル・説明文
    const ogTitle = document.querySelector(
      'meta[property="og:title"]'
    );

    if (ogTitle) {
      ogTitle.setAttribute("content", seo.title);
    }

    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );

    if (ogDescription) {
      ogDescription.setAttribute("content", seo.description);
    }
  }, [page]);

  const go = p => {
    location.hash = p;
    setPage(p);
    scrollTo(0, 0);
  };

  let C =
    page === "service" ? Service :
    page === "works" ? Works :
    page === "company" ? Company :
    page === "contact" ? Contact :
    Home;

  return (
    <>
      <Header setPage={go} />
      <C setPage={go} />
      <footer>
        <img src="/logo.jpeg" />
        <b>共一合同会社</b>
        <p>
          〒470-2337 愛知県知多郡武豊町字エケ屋敷23番地1<br />
          TEL 0562-85-1051
        </p>
        <small>© 2026 共一合同会社. All Rights Reserved.</small>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);