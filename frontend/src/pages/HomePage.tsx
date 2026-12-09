import { GuideCard } from '../components/home/GuideCard'
import '../styles/home.css'

export function HomePage() {
  return (
    <section className="home">
      <header className="home__hero">
        <p className="home__eyebrow">Pasen y vean</p>
        <h1 className="home__title">OnlyClowns</h1>
        <p className="home__tagline">
          El circo de las builds de WoW. Guías serias, actos de payaso y una
          nariz roja para cada especialización.
        </p>
      </header>
      <div className="home__grid">
        <GuideCard
          to="/general"
          variant="general"
          kicker="Acto 1"
          title="General"
          status="Buffs y Debuffs"
          available
          color="#ffcf5c"
        />
        <GuideCard
          to="/pve"
          variant="pve"
          kicker="Acto 2"
          title="PvE"
          available
          color="#35e0c8"
        />
      </div>
    </section>
  )
}
