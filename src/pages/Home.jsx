import { useState, useEffect, useCallback } from 'react'
import { fetchGames, fetchFeaturedGames, fetchCategories } from '../lib/supabase'
import Header from '../components/Header'
import Hero from '../components/Hero'
import CategoryBar from '../components/CategoryBar'
import GameCard from '../components/GameCard'
import GamePlayer from '../components/GamePlayer'
import styles from './Home.module.css'

function SkeletonCard() {
  return (
    <div className={styles.skeleton}>
      <div className="skeleton" style={{ aspectRatio: '4/3', borderRadius: '12px 12px 0 0' }} />
      <div style={{ padding: '10px 12px 12px' }}>
        <div className="skeleton" style={{ height: 14, width: '70%', marginBottom: 8, borderRadius: 6 }} />
        <div className="skeleton" style={{ height: 11, width: '40%', borderRadius: 6 }} />
      </div>
    </div>
  )
}

export default function Home() {
  const [games, setGames] = useState([])
  const [featuredGames, setFeaturedGames] = useState([])
  const [categories, setCategories] = useState(['All'])
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [activeGame, setActiveGame] = useState(null)

  // Load categories and featured games once
  useEffect(() => {
    Promise.all([fetchFeaturedGames(), fetchCategories()])
      .then(([featured, cats]) => {
        setFeaturedGames(featured)
        setCategories(cats)
      })
      .catch(console.error)
  }, [])

  // Load games when filter changes
  useEffect(() => {
    setLoading(true)
    fetchGames({ category: activeCategory, search: searchQuery })
      .then(data => {
        setGames(data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [activeCategory, searchQuery])

  const handleSearch = useCallback((q) => {
    setSearchQuery(q)
    setActiveCategory('All')
  }, [])

  const handleCategorySelect = useCallback((cat) => {
    setActiveCategory(cat)
    setSearchQuery('')
  }, [])

  const sectionTitle = searchQuery
    ? `Results for "${searchQuery}"`
    : activeCategory === 'All'
    ? '🕹️ All Games'
    : `${activeCategory} Games`

  return (
    <div className={styles.page}>
      <Header onSearch={handleSearch} searchQuery={searchQuery} />

      {!searchQuery && (
        <Hero featuredGames={featuredGames} onPlay={setActiveGame} />
      )}

      <main className={`container ${styles.main}`}>
        {!searchQuery && (
          <section id="featured" className={styles.section}>
            <h2 className={styles.sectionTitle}>🔥 Featured Games</h2>
            <div className={styles.grid}>
              {featuredGames.length === 0
                ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
                : featuredGames.map((game, i) => (
                    <GameCard key={game.id} game={game} onClick={setActiveGame} index={i} />
                  ))}
            </div>
          </section>
        )}

        <section id="all-games" className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{sectionTitle}</h2>
            {games.length > 0 && (
              <span className={styles.count}>{games.length} games</span>
            )}
          </div>

          <CategoryBar
            categories={categories}
            active={activeCategory}
            onSelect={handleCategorySelect}
          />

          <div className={styles.grid} style={{ marginTop: 20 }}>
            {loading
              ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
              : games.length === 0
              ? (
                <div className={styles.empty}>
                  <span className={styles.emptyIcon}>🎮</span>
                  <p>No games found</p>
                  <button onClick={() => { setSearchQuery(''); setActiveCategory('All') }}>
                    Clear filters
                  </button>
                </div>
              )
              : games.map((game, i) => (
                  <GameCard key={game.id} game={game} onClick={setActiveGame} index={i} />
                ))
            }
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerInner}>
            <span className={styles.footerLogo}>🎮 XTREMEGAMES</span>
            <span className={styles.footerText}>Play free online games — no download required</span>
          </div>
        </div>
      </footer>

      {activeGame && (
        <GamePlayer game={activeGame} onClose={() => setActiveGame(null)} />
      )}
    </div>
  )
}
