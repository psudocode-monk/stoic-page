import { useState } from "react"
import axios from "axios"
import bgImage from "../assets/bgImage.jpg"

const Home = () => {
  const defaultMessage =
    "Click the button below to get a random Stoic quote and reflect on timeless philosophy."
  const [quote, setQuote] = useState(defaultMessage)
  const [author, setAuthor] = useState("")
  const [loading, setLoading] = useState(false)

  const handleClick = async () => {
    setLoading(true)
    try {
      const res = await axios.get(
        "https://api.codetabs.com/v1/proxy?quest=https://stoic.tekloon.net/stoic-quote"
      )
      setQuote(res?.data?.data?.quote)
      setAuthor(res?.data?.data?.author)
    } catch (err) {
      console.error(err)
      setQuote("Failed to fetch quote. Please try again.")
      setAuthor("")
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setQuote(defaultMessage)
    setAuthor("")
  }

  return (
    <div
      className="relative flex items-center justify-center min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-bold drop-shadow-lg">
          Discover Stoic Wisdom
        </h1>

        <p className="text-gray-300 mt-6 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto italic leading-relaxed transition-all duration-500">
          “{quote}”
        </p>

        {author && (
          <p className="text-emerald-400 mt-4 text-lg font-semibold">
            — {author}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <button
            onClick={handleClick}
            disabled={loading}
            className={`px-10 py-3 text-lg font-semibold rounded-full bg-white/90 text-black backdrop-blur-sm transition-all duration-300 flex items-center justify-center gap-2 ${
              loading
                ? "opacity-70 cursor-not-allowed"
                : "hover:bg-white hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]"
            }`}
          >
            {loading ? (
              <>
                <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                <span></span>
              </>
            ) : (
              "Get Quote"
            )}
          </button>

          <button
            onClick={handleReset}
            className="px-10 py-3 text-lg font-semibold rounded-full bg-transparent border border-white/70 text-white hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home
