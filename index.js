import React, { useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function BlogSite() {
  const [darkMode, setDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminPanel, setAdminPanel] = useState(false);

  const blogPosts = [
    {
      title: "Welcome to DevChronicles",
      summary: "Your daily dose of tech tutorials, industry insights, and developer journeys.",
      date: "August 3, 2025"
    },
    {
      title: "Top 5 JavaScript Tricks for Beginners",
      summary: "Simple yet powerful JS tips to write cleaner and smarter code.",
      date: "August 2, 2025"
    },
    {
      title: "Understanding React Server Components",
      summary: "A peek into the future of React development with RSCs explained in plain English.",
      date: "August 1, 2025"
    }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleToggleAdmin = () => {
    setAdminPanel(!adminPanel);
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif', backgroundColor: darkMode ? '#111' : '#fff', color: darkMode ? '#fff' : '#000' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>DevChronicles</h1>
        <div>
          <button onClick={() => setDarkMode(!darkMode)}>{darkMode ? <Sun /> : <Moon />}</button>
          {!isLoggedIn ? (
            <button onClick={() => setIsLoggedIn(true)}>Login</button>
          ) : (
            <button onClick={handleToggleAdmin}>{adminPanel ? "Hide Admin" : "Admin Panel"}</button>
          )}
        </div>
      </header>

      {!isLoggedIn && (
        <section>
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <input placeholder="Username" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Login</button>
          </form>
        </section>
      )}

      {adminPanel && isLoggedIn && (
        <section>
          <h2>Admin Panel</h2>
          <p>Manage blog posts and user interactions (demo only).</p>
          <button>Add New Post (coming soon)</button>
        </section>
      )}

      <section>
        <h2>Latest Posts</h2>
        {blogPosts.map((post, i) => (
          <div key={i} style={{ border: '1px solid', padding: 10, marginBottom: 10 }}>
            <h3>{post.title}</h3>
            <p><small>{post.date}</small></p>
            <p>{post.summary}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Subscribe for Updates</h2>
        <form>
          <input type="email" placeholder="Your email address" required />
          <button type="submit">Subscribe</button>
        </form>
      </section>

      <section>
        <h2>Contact Us</h2>
        <form>
          <input placeholder="Your name" required />
          <input type="email" placeholder="Your email" required />
          <textarea placeholder="Your message" rows={4} required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      <footer style={{ marginTop: 20, borderTop: '1px solid', paddingTop: 10 }}>
        &copy; 2025 DevChronicles. All rights reserved.
      </footer>
    </div>
  );
}