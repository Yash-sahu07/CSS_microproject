import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import API from "../api/api";
import PromptForm from "../components/PromptForm";
import PromptCard from "../components/PromptCard";
import SearchBar from "../components/SearchBar";
import "../styles/Prompts.css";

function Prompts() {
  const location = useLocation();
  const [prompts, setPrompts] = useState([]);
  const [filteredPrompts, setFilteredPrompts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    "all",
    "React",
    "Backend",
    "Authentication",
    "UI/UX",
    "Testing",
    "Database",
    "DevOps",
    "Security"
  ];

  useEffect(() => {
    fetchPrompts();
  }, [location]);

  const fetchPrompts = () => {
    setLoading(true);
    API.get("/prompts")
      .then(res => {
        setPrompts(res.data || []);
        setFilteredPrompts(res.data || []);
      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    filterPrompts(term, selectedCategory);
  };

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    filterPrompts(searchTerm, category);
  };

  const filterPrompts = (search, category) => {
    let filtered = prompts;

    if (search.trim()) {
      filtered = filtered.filter(p =>
        p.title?.toLowerCase().includes(search.toLowerCase()) ||
        p.content?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "all") {
      filtered = filtered.filter(p =>
        p.content?.includes(category) || p.title?.includes(category)
      );
    }

    setFilteredPrompts(filtered);
  };

  const handlePromptAdded = () => {
    setShowForm(false);
    fetchPrompts();
  };

  return (
    <div className="prompts-container">
      {/* Header */}
      <div className="prompts-header">
        <div>
          <h1>Prompt Hub</h1>
          <p>Discover and share AI prompts to code faster</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary"
        >
          {showForm ? "Cancel" : "+ Add Prompt"}
        </button>
      </div>

      {/* Prompt Form */}
      {showForm && (
        <div className="form-section">
          <PromptForm onPromptAdded={handlePromptAdded} />
        </div>
      )}

      {/* Search */}
      <SearchBar
        value={searchTerm}
        onChange={handleSearch}
        placeholder="Search prompts by title or keywords..."
      />

      {/* Category Filter */}
      <div className="category-filter">
        <h3>Categories:</h3>
        <div className="category-tags">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-tag ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => handleCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Prompts Grid */}
      {loading ? (
        <div className="loading">Loading prompts...</div>
      ) : filteredPrompts.length > 0 ? (
        <div className="prompts-grid">
          {filteredPrompts.map(prompt => (
            <PromptCard key={prompt.id} prompt={prompt} onPromptAdded={handlePromptAdded} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No prompts found</h3>
          <p>Be the first to share a prompt or try different filters</p>
        </div>
      )}
    </div>
  );
}

export default Prompts;