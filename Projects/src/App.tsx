import React from 'react';
import './App.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import MainLayoutPage from './mainLayoutPage/MainLayoutPage';
import HomePage from './pages/homePage/HomePage';
import NotFoundPage from './pages/notFoundPage/NotFoundPage';
import BookShow from './pages/bookShow/BookShow';
import CategoriesPage from './pages/management/productManagement/categories/CategoriesPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayoutPage />}>
          <Route path="/" element={<BookShow />} />
          <Route path="/all_videos" element={<HomePage />} />
          <Route path="/included_with_prime" element={<BookShow />} />

          {/* Admin Route */}
          <Route path="/admin/categories" element={<CategoriesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
