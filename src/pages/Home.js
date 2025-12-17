import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "18px" }}>
      <h1 style={{ fontSize: "36px", marginBottom: "8px" }}>
        SportWave Sportswear
      </h1>

      <p style={{ color: "#b7c0cc", marginBottom: "18px" }}>
        Shop high-performance sportswear for men and women.
      </p>

      <section className="nikeGrid">
        {/* MEN (TOP BIG) */}
        <Link
          to="/mens"
          className="nikeTile big"
          style={{ backgroundImage: "url(/images/home-men.jpg)" }}
        >
          <div className="nikeOverlay">
            <h2>Men</h2>
            <p>Tees, shorts, hoodies, joggers</p>
            <span className="nikeBtn">Shop Men →</span>
          </div>
        </Link>

        {/* WOMEN (BOTTOM) */}
        <Link
          to="/womens"
          className="nikeTile"
          style={{ backgroundImage: "url(/images/home-women.jpg)" }}
        >
          <div className="nikeOverlay">
            <h2>Women</h2>
            <p>Leggings, sports bras, jackets</p>
            <span className="nikeBtn">Shop Women →</span>
          </div>
        </Link>
      </section>
    </div>
  );
}

export default Home;
