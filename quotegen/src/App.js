
import { useState } from "react";
import Button from "./components/Button";
import Card from "./components/Card";
// import { motion } from "framer-motion";


const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    tag: "Motivation"
  },
  {
    text: "Success is not the key to happiness. Happiness is the key to success.",
    author: "Albert Schweitzer",
    tag: "Success"
  },
  {
    text: "Your time is limited, so don’t waste it living someone else’s life.",
    author: "Steve Jobs",
    tag: "Life"
  },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
    tag: "Creativity"
  },
  {
    text: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein",
    tag: "Opportunity"
  }
];

export default function QuoteGenerator() {
  const [quote, setQuote] = useState(quotes[0]);

  const generateQuote = () => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * quotes.length);
    } while (quotes[randomIndex].text === quote.text);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div className="wisdom-bg min-h-screen w-full flex items-center justify-center p-0">
      <div className="flex flex-col items-center justify-center w-full" style={{ minHeight: '100vh' }}>
        <h1 className="wisdom-title">Daily Wisdom</h1>
        <p className="wisdom-desc">Discover inspiring quotes that spark creativity, motivation, and reflection. Let wisdom guide your journey.</p>
        <Card className="wisdom-card">
          <div className="wisdom-quote-icon">&quot;</div>
          <div className="wisdom-quote-content">
            <p className="wisdom-quote-text">{quote.text}</p>
            <div className="wisdom-quote-meta">
              <span className="wisdom-quote-author">— {quote.author}</span>
              <span className="wisdom-quote-tag">{quote.tag}</span>
            </div>
          </div>
        </Card>
        <div className="wisdom-controls">
          <Button onClick={generateQuote} className="wisdom-btn-main">&#x21bb; New Quote</Button>
          <button className="wisdom-btn-icon" title="Favorite">&#x2661;</button>
          <button className="wisdom-btn-icon" title="Share">&#x1F517;</button>
        </div>
        <div className="wisdom-footer">Find inspiration in every moment</div>
      </div>
    </div>
  );
}
