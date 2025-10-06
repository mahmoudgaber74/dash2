import React from 'react';
import Card from './UI/Card';

const PreviewCard = ({ product }) => {
  return (
    <Card className="sticky top-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Product Preview</h3>
      
      {product.image ? (
        <div className="bg-gray-100 rounded-xl p-4 mb-4">
          <img
            src={typeof product.image === 'string' ? product.image : URL.createObjectURL(product.image)}
            alt="Product preview"
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>
      ) : (
        <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
          <span className="text-gray-500">No image</span>
        </div>
      )}
      
      <div className="space-y-3">
        <div>
          <h4 className="font-semibold text-gray-800">English Name</h4>
          <p className="text-gray-600">{product.nameEn || 'Not set'}</p>
        </div>
        
        <div>
          <h4 className="font-semibold text-gray-800">Arabic Name</h4>
          <p className="text-gray-600">{product.nameAr || 'Not set'}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold text-gray-800">Original Price</h4>
            <p className="text-gray-600">${product.originalPrice || '0'}</p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800">Discount Price</h4>
            <p className="text-green-600 font-semibold">
              ${product.discountPrice || product.originalPrice || '0'}
            </p>
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold text-gray-800">Quantity</h4>
          <p className="text-gray-600">{product.quantity || '0'}</p>
        </div>
        
        <div>
          <h4 className="font-semibold text-gray-800">Availability</h4>
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
            product.availability 
              ? 'bg-green-100 text-green-800' 
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {product.availability ? 'Available' : 'Coming Soon'}
          </span>
        </div>
      </div>
    </Card>
  );
};

export default PreviewCard;