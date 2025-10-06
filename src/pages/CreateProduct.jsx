import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/UI/Card';
import Input from '../components/UI/Input';
import Button from '../components/UI/Button';
import PreviewCard from '../components/PreviewCard';
import { useNotification } from '../hooks/useNotification';
import { productsAPI, categoriesAPI } from '../services/api';

const CreateProduct = () => {
  const [formData, setFormData] = useState({
    nameAr: '',
    nameEn: '',
    descriptionAr: '',
    descriptionEn: '',
    image: null,
    originalPrice: '',
    discountPrice: '',
    quantity: '',
    category: '',
    availability: true,
  });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [savedProduct, setSavedProduct] = useState(null);

  const { showNotification } = useNotification();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      if (response.success) {
        setCategories(response.categories || []);
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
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
      const submitData = {
        nameAr: formData.nameAr,
        nameEn: formData.nameEn,
        descriptionAr: formData.descriptionAr,
        descriptionEn: formData.descriptionEn,
        originalPrice: parseFloat(formData.originalPrice),
        discountPrice: formData.discountPrice ? parseFloat(formData.discountPrice) : null,
        quantity: parseInt(formData.quantity),
        category: formData.category,
        availability: formData.availability,
        image: formData.image,
      };

      const response = await productsAPI.create(submitData);

      if (response.success) {
        showNotification('Product created successfully!', 'success');
        setSavedProduct(response.product);
        
        setFormData({
          nameAr: '',
          nameEn: '',
          descriptionAr: '',
          descriptionEn: '',
          image: null,
          originalPrice: '',
          discountPrice: '',
          quantity: '',
          category: '',
          availability: true,
        });
        document.getElementById('product-image').value = '';
      } else {
        showNotification(response.message || 'Failed to create product', 'error');
      }
    } catch (error) {
      showNotification('Failed to create product. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Create Product</h1>
        <p className="text-gray-600 mb-8">Add new products to your inventory</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Input
                  label="Product Name (Arabic)"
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
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                    placeholder="Product description in Arabic"
                    disabled={loading}
                  />
                </div>
              </div>
              
              <div>
                <Input
                  label="Product Name (English)"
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
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                    placeholder="Product description in English"
                    disabled={loading}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Image
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-primary transition-colors duration-200">
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                  id="product-image"
                  accept="image/*"
                  disabled={loading}
                />
                <label htmlFor="product-image" className="cursor-pointer">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-600">Click to upload product image</p>
                  {formData.image && (
                    <p className="text-sm text-green-600 mt-2">
                      Selected: {formData.image.name}
                    </p>
                  )}
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <Input
                label="Original Price ($)"
                type="number"
                name="originalPrice"
                value={formData.originalPrice}
                onChange={handleInputChange}
                required
                disabled={loading}
                min="0"
                step="0.01"
              />
              <Input
                label="Discount Price ($)"
                type="number"
                name="discountPrice"
                value={formData.discountPrice}
                onChange={handleInputChange}
                disabled={loading}
                min="0"
                step="0.01"
              />
              <Input
                label="Quantity Available"
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                required
                disabled={loading}
                min="0"
              />
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                required
                disabled={loading}
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat._id}>
                    {cat.nameEn} / {cat.nameAr}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6 flex items-center">
              <label className="flex items-center cursor-pointer">
                <div className="relative">
                  <input
                    type="checkbox"
                    name="availability"
                    checked={formData.availability}
                    onChange={handleInputChange}
                    className="sr-only"
                    disabled={loading}
                  />
                  <div className={`block w-14 h-8 rounded-full transition-colors duration-200 ${
                    formData.availability ? 'bg-primary' : 'bg-gray-300'
                  }`}></div>
                  <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform duration-200 ${
                    formData.availability ? 'transform translate-x-6' : ''
                  }`}></div>
                </div>
                <div className="ml-3 text-gray-700 font-medium">
                  {formData.availability ? 'Available' : 'Coming Soon'}
                </div>
              </label>
            </div>

            <div className="mt-8">
              <Button 
                type="submit" 
                variant="secondary" 
                className="w-full md:w-auto"
                disabled={loading}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Creating...
                  </div>
                ) : (
                  'Save Product'
                )}
              </Button>
            </div>
          </form>
        </Card>

        {savedProduct && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <PreviewCard product={savedProduct} />
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CreateProduct;