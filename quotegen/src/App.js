import { useState } from "react";
import Button from "./components/Button";
import Card from "./components/Card";
import "./App.css";

const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    tag: "Motivation",
    color: "#FF6B6B"
  },
  {
    text: "Success is not the key to happiness. Happiness is the key to success.",
    author: "Albert Schweitzer",
    tag: "Success",
    color: "#4ECDC4"
  },
  {
    text: "Your time is limited, so don't waste it living someone else's life.",
    author: "Steve Jobs",
    tag: "Life",
    color: "#95E1D3"
  },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
    tag: "Creativity",
    color: "#F38181"
  },
  {
    text: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein",
    tag: "Opportunity",
    color: "#AA96DA"
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    tag: "Dreams",
    color: "#FCBAD3"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    tag: "Belief",
    color: "#A8E6CF"
  },
  {
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
    tag: "Life",
    color: "#FF6B6B"
  },
  {
    text: "The purpose of our lives is to be happy.",
    author: "Dalai Lama",
    tag: "Happiness",
    color: "#FFD93D"
  },
  {
    text: "Get busy living or get busy dying.",
    author: "Stephen King",
    tag: "Life",
    color: "#6BCF7F"
  },
  {
    text: "You only live once, but if you do it right, once is enough.",
    author: "Mae West",
    tag: "Life",
    color: "#FF6B9D"
  },
  {
    text: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb",
    tag: "Action",
    color: "#8B7355"
  },
  {
    text: "Whether you think you can or you think you can't, you're right.",
    author: "Henry Ford",
    tag: "Mindset",
    color: "#4A90E2"
  },
  {
    text: "I have not failed. I've just found 10,000 ways that won't work.",
    author: "Thomas Edison",
    tag: "Perseverance",
    color: "#F4A261"
  },
  {
    text: "A person who never made a mistake never tried anything new.",
    author: "Albert Einstein",
    tag: "Growth",
    color: "#E76F51"
  },
  {
    text: "The only impossible journey is the one you never begin.",
    author: "Tony Robbins",
    tag: "Action",
    color: "#2A9D8F"
  },
  {
    text: "Life is 10% what happens to you and 90% how you react to it.",
    author: "Charles R. Swindoll",
    tag: "Attitude",
    color: "#E9C46A"
  },
  {
    text: "The mind is everything. What you think you become.",
    author: "Buddha",
    tag: "Mindset",
    color: "#8E6C88"
  },
  {
    text: "The best revenge is massive success.",
    author: "Frank Sinatra",
    tag: "Success",
    color: "#D4A5A5"
  },
  {
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
    tag: "Motivation",
    color: "#9B786F"
  },
  {
    text: "Everything you've ever wanted is on the other side of fear.",
    author: "George Addair",
    tag: "Courage",
    color: "#FF6B6B"
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    tag: "Perseverance",
    color: "#A8DADC"
  },
  {
    text: "Our lives begin to end the day we become silent about things that matter.",
    author: "Martin Luther King Jr.",
    tag: "Justice",
    color: "#457B9D"
  },
  {
    text: "What we think, we become.",
    author: "Buddha",
    tag: "Mindset",
    color: "#F1FAEE"
  },
  {
    text: "The only person you are destined to become is the person you decide to be.",
    author: "Ralph Waldo Emerson",
    tag: "Choice",
    color: "#E63946"
  },
  {
    text: "Go confidently in the direction of your dreams! Live the life you've imagined.",
    author: "Henry David Thoreau",
    tag: "Dreams",
    color: "#F4A261"
  },
  {
    text: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky",
    tag: "Action",
    color: "#2A9D8F"
  },
  {
    text: "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.",
    author: "Maya Angelou",
    tag: "Empathy",
    color: "#E9C46A"
  },
  {
    text: "Either you run the day, or the day runs you.",
    author: "Jim Rohn",
    tag: "Productivity",
    color: "#264653"
  },
  {
    text: "The two most important days in your life are the day you are born and the day you find out why.",
    author: "Mark Twain",
    tag: "Purpose",
    color: "#E76F51"
  },
  {
    text: "Whatever you can do, or dream you can, begin it. Boldness has genius, power and magic in it.",
    author: "Johann Wolfgang von Goethe",
    tag: "Action",
    color: "#8E6C88"
  },
  {
    text: "The best way to predict your future is to create it.",
    author: "Abraham Lincoln",
    tag: "Future",
    color: "#FF6B9D"
  },
  {
    text: "Life shrinks or expands in proportion to one's courage.",
    author: "Anaïs Nin",
    tag: "Courage",
    color: "#6BCF7F"
  },
  {
    text: "If you look at what you have in life, you'll always have more. If you look at what you don't have in life, you'll never have enough.",
    author: "Oprah Winfrey",
    tag: "Gratitude",
    color: "#FFD93D"
  },
  {
    text: "You must be the change you wish to see in the world.",
    author: "Mahatma Gandhi",
    tag: "Change",
    color: "#FF6B6B"
  },
  {
    text: "Strive not to be a success, but rather to be of value.",
    author: "Albert Einstein",
    tag: "Value",
    color: "#4ECDC4"
  },
  {
    text: "Great minds discuss ideas; average minds discuss events; small minds discuss people.",
    author: "Eleanor Roosevelt",
    tag: "Wisdom",
    color: "#95E1D3"
  },
  {
    text: "I would rather die of passion than of boredom.",
    author: "Vincent van Gogh",
    tag: "Passion",
    color: "#F38181"
  },
  {
    text: "Dream big and dare to fail.",
    author: "Norman Vaughan",
    tag: "Dreams",
    color: "#FCBAD3"
  },
  {
    text: "The way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
    tag: "Action",
    color: "#A8E6CF"
  },
  {
    text: "Don't let yesterday take up too much of today.",
    author: "Will Rogers",
    tag: "Present",
    color: "#FF6B6B"
  },
  {
    text: "You learn more from failure than from success. Don't let it stop you. Failure builds character.",
    author: "Unknown",
    tag: "Failure",
    color: "#4ECDC4"
  },
  {
    text: "If you are working on something that you really care about, you don't have to be pushed. The vision pulls you.",
    author: "Steve Jobs",
    tag: "Vision",
    color: "#95E1D3"
  },
  {
    text: "People who are crazy enough to think they can change the world, are the ones who do.",
    author: "Rob Siltanen",
    tag: "Change",
    color: "#F38181"
  },
  {
    text: "Failure will never overtake me if my determination to succeed is strong enough.",
    author: "Og Mandino",
    tag: "Determination",
    color: "#AA96DA"
  },
  {
    text: "We may encounter many defeats but we must not be defeated.",
    author: "Maya Angelou",
    tag: "Resilience",
    color: "#FCBAD3"
  },
  {
    text: "Knowing is not enough; we must apply. Wishing is not enough; we must do.",
    author: "Johann Wolfgang Von Goethe",
    tag: "Action",
    color: "#A8E6CF"
  },
  {
    text: "Imagine your life is perfect in every respect; what would it look like?",
    author: "Brian Tracy",
    tag: "Vision",
    color: "#FF6B6B"
  },
  {
    text: "We generate fears while we sit. We overcome them by action.",
    author: "Dr. Henry Link",
    tag: "Fear",
    color: "#4ECDC4"
  }
];

export default function QuoteGenerator() {
  const [quote, setQuote] = useState(quotes[0]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [shareMessage, setShareMessage] = useState("");

  const generateQuote = () => {
    setShareMessage("");
    setIsAnimating(true);
    setTimeout(() => {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * quotes.length);
      } while (quotes[randomIndex].text === quote.text);
      setQuote(quotes[randomIndex]);
      setIsAnimating(false);
    }, 300);
  };

  const handleFavorite = () => {
    setFavoriteCount(prev => prev + 1);
  };

  const handleShare = async () => {
    const text = '"' + quote.text + '" — ' + quote.author;
    setShareMessage("");

    if (navigator.share) {
      try {
        await navigator.share({ title: "Daily Wisdom", text });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }

    try {
      if (!navigator.clipboard?.writeText) {
        setShareMessage("Copying is unavailable in this browser.");
        return;
      }
      await navigator.clipboard.writeText(text);
      setShareMessage("Quote copied to clipboard.");
    } catch {
      setShareMessage("Could not copy the quote.");
    }
  };

  return (
    <div className="app-container">
      <div className="wisdom-bg">
        {/* Floating Background Elements */}
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
      </div>

      <div className="wisdom-container">
        {/* Header */}
        <header className="wisdom-header">
          <div className="wisdom-logo">💭</div>
          <h1 className="wisdom-title">daily wisdom</h1>
          <p className="wisdom-desc">
            quotes that might make you think, smile, or both :)
          </p>
        </header>

        {/* Main Quote Card */}
        <main className="wisdom-main">
          <div className={`wisdom-card-wrapper ${isAnimating ? 'animating' : ''}`}>
            <Card className="wisdom-card">
              <div className="wisdom-quote-icon" style={{ color: quote.color }}>
                "
              </div>
              <div className="wisdom-quote-content">
                <blockquote className="wisdom-quote-text">
                  {quote.text}
                </blockquote>
                <div className="wisdom-divider"></div>
                <div className="wisdom-quote-footer">
                  <cite className="wisdom-quote-author">{quote.author}</cite>
                  <span className="wisdom-quote-tag" style={{ borderLeftColor: quote.color }}>
                    {quote.tag}
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="wisdom-controls">
            <button 
              className="wisdom-btn-icon" 
              onClick={handleFavorite} 
              title="Add to favorites"
              aria-label="Favorite"
            >
              <span className="icon">♥</span>
              {favoriteCount > 0 && <span className="badge">{favoriteCount}</span>}
            </button>
            
            <Button 
              onClick={generateQuote}
              disabled={isAnimating}
              className="wisdom-btn-main"
              aria-label="Generate new quote"
            >
              <span className="btn-icon">🎲</span>
              <span>gimme another</span>
            </Button>
            
            <button 
              className="wisdom-btn-icon" 
              onClick={handleShare} 
              title="Share quote"
              aria-label="Share"
            >
              <span className="icon">⤴</span>
            </button>
          </div>

          <p className="wisdom-share-status" role="status">{shareMessage}</p>

          {/* Statistics */}
          <div className="wisdom-stats">
            <div className="stat-item">
              <span className="stat-number">{quotes.length}</span>
              <span className="stat-label">Quotes</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">{favoriteCount}</span>
              <span className="stat-label">Favorites</span>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="wisdom-footer">
          <span className="footer-icon">☕</span>
          <span>made with coffee and good vibes</span>
        </footer>
      </div>
    </div>
  );
}
