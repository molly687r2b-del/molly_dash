import React, { useEffect, useState } from 'react';
import { Search, Bell, BookOpen, User, Home, Star, MapPin } from 'lucide-react';

export default function App() {
  const [books, setBooks] = useState([]);
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch books from your C# ASP.NET Core API
  useEffect(() => {
    fetch('http://localhost:5152/api/books')
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error('Error connecting to backend:', err));
  }, []);

  // Theme Colors matching Dark Academia palette
  const colors = {
    green: '#2B3A2E',
    cream: '#F5F1E6',
    brown: '#4A362B',
    gold: '#CBA165',
    cardBg: '#212B23',
  };

  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      style={{
        backgroundColor: colors.green,
        color: colors.cream,
        minHeight: '100vh',
        maxWidth: '430px',
        margin: '0 auto',
        fontFamily: 'serif',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 0 20px rgba(0,0,0,0.5)',
      }}
    >
      {/* HEADER */}
      <header style={{ padding: '20px 20px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <p style={{ margin: 0, fontSize: '14px', opacity: 0.8 }}>Hello, Sovanny Sonita 👋</p>
          <h2 style={{ margin: 0, fontSize: '20px', fontFamily: 'serif', color: colors.cream }}>
            What do you want to read today?
          </h2>
        </div>
        <div style={{ position: 'relative' }}>
          <Bell size={22} color={colors.gold} />
          <span
            style={{
              position: 'absolute',
              top: -2,
              right: -2,
              backgroundColor: '#d9534f',
              borderRadius: '50%',
              width: '8px',
              height: '8px',
            }}
          />
        </div>
      </header>

      {/* SEARCH BAR */}
      <div style={{ padding: '0 20px 15px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: colors.cardBg,
            borderRadius: '12px',
            padding: '10px 15px',
            border: `1px solid ${colors.brown}`,
          }}
        >
          <Search size={18} color={colors.gold} style={{ marginRight: '10px' }} />
          <input
            type="text"
            placeholder="Search books, author, category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: colors.cream,
              width: '100%',
              fontSize: '14px',
            }}
          />
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <main style={{ flex: 1, padding: '0 20px 80px', overflowY: 'auto' }}>
        {/* CATEGORIES */}
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', color: colors.gold, marginBottom: '10px' }}>Categories</h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['Fiction', 'Self Help', 'Science', 'History', 'Psychology'].map((cat) => (
              <span
                key={cat}
                style={{
                  backgroundColor: colors.cardBg,
                  border: `1px solid ${colors.brown}`,
                  padding: '6px 14px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  color: colors.cream,
                }}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* BOOKS LIST FROM C# BACKEND */}
        <div>
          <h3 style={{ fontSize: '16px', color: colors.gold, marginBottom: '10px' }}>
            Available Books ({filteredBooks.length})
          </h3>

          {filteredBooks.length === 0 ? (
            <p style={{ opacity: 0.6, fontSize: '14px' }}>No books found or loading from API...</p>
          ) : (
            filteredBooks.map((book) => (
              <div
                key={book.id}
                style={{
                  backgroundColor: colors.cardBg,
                  borderRadius: '12px',
                  padding: '12px',
                  marginBottom: '12px',
                  display: 'flex',
                  gap: '12px',
                  border: `1px solid ${colors.brown}`,
                }}
              >
                <img
                  src={book.coverImageUrl}
                  alt={book.title}
                  style={{ width: '65px', height: '95px', objectFit: 'cover', borderRadius: '6px' }}
                />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ margin: '0 0 4px', fontSize: '16px', color: colors.cream }}>{book.title}</h4>
                    <p style={{ margin: 0, fontSize: '13px', opacity: 0.7 }}>{book.author}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', color: colors.gold }}>
                      <Star size={12} fill={colors.gold} style={{ marginRight: '2px' }} /> {book.rating}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', opacity: 0.6 }}>
                      <MapPin size={12} style={{ marginRight: '2px' }} /> {book.location}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* BOTTOM NAVIGATION BAR */}
      <nav
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: '430px',
          backgroundColor: colors.cardBg,
          borderTop: `1px solid ${colors.brown}`,
          display: 'flex',
          justifyContent: 'space-around',
          padding: '12px 0',
        }}
      >
        <button onClick={() => setActiveTab('home')} style={{ background: 'none', border: 'none', color: activeTab === 'home' ? colors.gold : colors.cream }}>
          <Home size={20} />
        </button>
        <button onClick={() => setActiveTab('search')} style={{ background: 'none', border: 'none', color: activeTab === 'search' ? colors.gold : colors.cream }}>
          <Search size={20} />
        </button>
        <button onClick={() => setActiveTab('library')} style={{ background: 'none', border: 'none', color: activeTab === 'library' ? colors.gold : colors.cream }}>
          <BookOpen size={20} />
        </button>
        <button onClick={() => setActiveTab('profile')} style={{ background: 'none', border: 'none', color: activeTab === 'profile' ? colors.gold : colors.cream }}>
          <User size={20} />
        </button>
      </nav>
    </div>
  );
}