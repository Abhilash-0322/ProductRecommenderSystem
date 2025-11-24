import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import ProductList from './components/ProductList';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { products } from './data/products';
import { getProductRecommendations } from './services/groqService';

function App() {
  const [displayedProducts, setDisplayedProducts] = useState(products);
  const [recommendedIds, setRecommendedIds] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = async (query) => {
    setIsLoading(true);
    setError(null);
    setSearchQuery(query);

    try {
      const ids = await getProductRecommendations(query, products);
      
      if (ids.length === 0) {
        setError('No matching products found. Try a different search query.');
        setRecommendedIds([]);
        setDisplayedProducts(products);
      } else {
        setRecommendedIds(ids);
        // Show recommended products first, then others
        const recommended = products.filter(p => ids.includes(p.id));
        const others = products.filter(p => !ids.includes(p.id));
        setDisplayedProducts([...recommended, ...others]);
      }
    } catch (err) {
      console.error('Search error:', err);
      setError(err.message || 'Failed to get recommendations. Please try again.');
      setRecommendedIds([]);
      setDisplayedProducts(products);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setRecommendedIds([]);
    setDisplayedProducts(products);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              🛍️ Product Recommendation System
            </h1>
            <p className="text-gray-600 mt-1">
              Find the perfect products with LLM-Agent powered recommendations
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {error && (
          <ErrorMessage 
            message={error} 
            onDismiss={() => setError(null)} 
          />
        )}

        {searchQuery && !isLoading && !error && recommendedIds.length > 0 && (
          <div className="mb-6 bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-gray-800">
                  AI Recommendations for: <span className="text-blue-600">"{searchQuery}"</span>
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Found {recommendedIds.length} product{recommendedIds.length !== 1 ? 's' : ''} matching your preferences
                </p>
              </div>
              <button
                onClick={handleClearSearch}
                className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200"
              >
                Clear Search
              </button>
            </div>
          </div>
        )}

        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-600">
              Showing {displayedProducts.length} product{displayedProducts.length !== 1 ? 's' : ''}
              {recommendedIds.length > 0 && (
                <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                  {recommendedIds.length} AI Recommended
                </span>
              )}
            </div>
            <ProductList 
              products={displayedProducts} 
              recommendedIds={recommendedIds}
            />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600">
          <p className="text-sm">
            Powered by <span className="font-semibold text-blue-600">Groq AI</span> • 
            Built with <span className="font-semibold">React</span> & <span className="font-semibold">Tailwind</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
