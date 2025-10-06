import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/UI/Card';
import Input from '../components/UI/Input';
import Button from '../components/UI/Button';
import { useNotification } from '../hooks/useNotification';
import { categoriesAPI } from '../services/api';

const CreateCategory = () => {
  const [formData, setFormData] = useState({
    nameAr: '',
    nameEn: '',
    descriptionAr: '',
    descriptionEn: '',
    image: null,
  });
  const [loading, setLoading] = useState(false);

  const { showNotification } = useNotification();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      image: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await categoriesAPI.create(formData);

      if (response.success) {
        showNotification('Category created successfully!', 'success');
        setFormData({
          nameAr: '',
          nameEn: '',
          descriptionAr: '',
          descriptionEn: '',
          image: null,
        });
        document.getElementById('category-image').value = '';
      } else {
        showNotification(response.message || 'Failed to create category', 'error');
      }
    } catch (error) {
      showNotification('Failed to create category. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Create Category</h1>
        <p className="text-gray-600 mb-8">Add new product categories to your store</p>
      </motion.div>

      <Card className="mb-8">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Input
                label="Category Name (Arabic)"
                name="nameAr"
                value={formData.nameAr}
                onChange={handleInputChange}
                required
                disabled={loading}
              />
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description (Arabic)
                </label>
                <textarea
                  name="descriptionAr"
                  value={formData.descriptionAr}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                  placeholder="Category description in Arabic"
                  disabled={loading}
                />
              </div>
            </div>
            
            <div>
              <Input
                label="Category Name (English)"
                name="nameEn"
                value={formData.nameEn}
                onChange={handleInputChange}
                required
                disabled={loading}
              />
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description (English)
                </label>
                <textarea
                  name="descriptionEn"
                  value={formData.descriptionEn}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                  placeholder="Category description in English"
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category Image
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-primary transition-colors duration-200">
              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                id="category-image"
                accept="image/*"
                disabled={loading}
              />
              <label htmlFor="category-image" className="cursor-pointer">
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-gray-600">Click to upload category image</p>
                <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
                {formData.image && (
                  <p className="text-sm text-green-600 mt-2">
                    Selected: {formData.image.name}
                  </p>
                )}
              </label>
            </div>
          </div>

          <div className="mt-8">
            <Button 
              type="submit" 
              variant="primary" 
              className="w-full md:w-auto"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Creating...
                </div>
              ) : (
                'Save Category'
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default CreateCategory;