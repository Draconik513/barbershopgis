import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const AdminPanel = () => {
  const [barbershops, setBarbershops] = useState([]);
  const [editingShop, setEditingShop] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    lat: '',
    lng: '',
    address: '',
    rating: '',
    reviews: '',
    operational_days: '',
    operational_hours: '',
    price_range: ['', ''],
    services: '',
    facilities: '',
    phone: '',
    website: '',
    images: '',
    density: 'sepi',
    busy_hours: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [imagePreviews, setImagePreviews] = useState([]);

  useEffect(() => {
    fetchBarbershops();
  }, []);

  const fetchBarbershops = async () => {
    try {
      const { data, error } = await supabase
        .from('barbershops')
        .select('*')
        .order('name');
      
      if (error) throw error;
      setBarbershops(data || []);
    } catch (error) {
      console.error('Error fetching barbershops:', error.message);
      setMessage('Error fetching data: ' + error.message);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'price_range_min' || name === 'price_range_max') {
      const newPriceRange = [...formData.price_range];
      if (name === 'price_range_min') newPriceRange[0] = value;
      if (name === 'price_range_max') newPriceRange[1] = value;
      setFormData({ ...formData, price_range: newPriceRange });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const parseArrayInput = (input) => {
    return input.split(',').map(item => item.trim()).filter(item => item);
  };

  // Fungsi untuk handle upload multiple images
  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    
    // Create previews
    const previews = files.map(file => URL.createObjectURL(file));
    setImagePreviews(prev => [...prev, ...previews]);
    
    const imageUrls = [];
    for (let i = 0; i < files.length; i++) {
      try {
        const fileName = `${Date.now()}-${files[i].name}`;
        const { error: uploadError } = await supabase.storage
          .from('barbershop-images')
          .upload(fileName, files[i]);
        
        if (uploadError) throw uploadError;
        
        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from('barbershop-images')
          .getPublicUrl(fileName);
        
        imageUrls.push(publicUrl);
      } catch (error) {
        console.error('Failed to upload image:', error);
        setMessage('Gagal mengupload gambar: ' + error.message);
      }
    }
    
    // Add to form data
    const currentImages = formData.images ? formData.images.split(',').filter(url => url.trim()) : [];
    const allImages = [...currentImages, ...imageUrls];
    setFormData({
      ...formData,
      images: allImages.join(', ')
    });
  };

  // Fungsi untuk remove image
  const removeImage = (index) => {
    const currentImages = formData.images.split(',').filter(url => url.trim());
    currentImages.splice(index, 1);
    setFormData({
      ...formData,
      images: currentImages.join(', ')
    });
    
    // Also remove from previews
    const newPreviews = [...imagePreviews];
    newPreviews.splice(index, 1);
    setImagePreviews(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Validasi jumlah gambar
      const imageArray = parseArrayInput(formData.images);
      if (imageArray.length === 0) {
        throw new Error('Minimal upload 1 gambar');
      }
      if (imageArray.length > 3) {
        throw new Error('Maksimal 3 gambar');
      }

      const shopData = {
        name: formData.name,
        lat: parseFloat(formData.lat),
        lng: parseFloat(formData.lng),
        address: formData.address,
        rating: parseFloat(formData.rating) || 0,
        reviews: parseInt(formData.reviews) || 0,
        operational_days: formData.operational_days,
        operational_hours: formData.operational_hours,
        price_range: [parseInt(formData.price_range[0]) || 0, parseInt(formData.price_range[1]) || 0],
        services: parseArrayInput(formData.services),
        facilities: parseArrayInput(formData.facilities),
        phone: formData.phone,
        website: formData.website,
        images: parseArrayInput(formData.images),
        density: formData.density,
        busy_hours: parseArrayInput(formData.busy_hours)
      };

      if (editingShop) {
        // Update existing
        const { error } = await supabase
          .from('barbershops')
          .update(shopData)
          .eq('id', editingShop.id);
        
        if (error) throw error;
        setMessage('Barbershop updated successfully!');
      } else {
        // Insert new
        const { error } = await supabase
          .from('barbershops')
          .insert([shopData]);
        
        if (error) throw error;
        setMessage('Barbershop added successfully!');
      }

      // Reset form
      setFormData({
        name: '',
        lat: '',
        lng: '',
        address: '',
        rating: '',
        reviews: '',
        operational_days: '',
        operational_hours: '',
        price_range: ['', ''],
        services: '',
        facilities: '',
        phone: '',
        website: '',
        images: '',
        density: 'sepi',
        busy_hours: ''
      });
      setImagePreviews([]);
      setEditingShop(null);
      fetchBarbershops();
    } catch (error) {
      console.error('Error saving barbershop:', error.message);
      setMessage('Error saving data: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (shop) => {
    setEditingShop(shop);
    setFormData({
      name: shop.name,
      lat: shop.lat,
      lng: shop.lng,
      address: shop.address,
      rating: shop.rating,
      reviews: shop.reviews,
      operational_days: shop.operational_days,
      operational_hours: shop.operational_hours,
      price_range: shop.price_range,
      services: shop.services.join(', '),
      facilities: shop.facilities.join(', '),
      phone: shop.phone || '',
      website: shop.website || '',
      images: shop.images.join(', '),
      density: shop.density,
      busy_hours: (shop.busy_hours || []).join(', ')
    });
    setImagePreviews(shop.images);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this barbershop?')) return;
    
    try {
      const { error } = await supabase
        .from('barbershops')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      setMessage('Barbershop deleted successfully!');
      fetchBarbershops();
    } catch (error) {
      console.error('Error deleting barbershop:', error.message);
      setMessage('Error deleting data: ' + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Admin Panel - Manage Barbershops</h1>
          <a 
            href="/" 
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
          >
            Back to Main App
          </a>
        </div>
        
        {message && (
          <div className={`p-3 mb-4 rounded ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingShop ? 'Edit Barbershop' : 'Add New Barbershop'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Latitude *</label>
              <input
                type="number"
                step="any"
                name="lat"
                value={formData.lat}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Longitude *</label>
              <input
                type="number"
                step="any"
                name="lng"
                value={formData.lng}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Rating</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                name="rating"
                value={formData.rating}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Reviews Count</label>
              <input
                type="number"
                name="reviews"
                value={formData.reviews}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Operational Days *</label>
              <input
                type="text"
                name="operational_days"
                value={formData.operational_days}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                required
                placeholder="Setiap Hari"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Operational Hours *</label>
              <input
                type="text"
                name="operational_hours"
                value={formData.operational_hours}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                required
                placeholder="08:00 - 21:00"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Min Price</label>
              <input
                type="number"
                name="price_range_min"
                value={formData.price_range[0]}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Max Price</label>
              <input
                type="number"
                name="price_range_max"
                value={formData.price_range[1]}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Services (comma separated)</label>
              <input
                type="text"
                name="services"
                value={formData.services}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                placeholder="Potong Rambut, Cukur Rambut, Pijat"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Facilities (comma separated)</label>
              <input
                type="text"
                name="facilities"
                value={formData.facilities}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                placeholder="AC, Free WiFi, Parkir Luas"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Website</label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
            </div>
            
            {/* Image Upload Section */}
            <div className="mb-4 md:col-span-2">
              <label className="block text-sm font-medium mb-2">Gambar (Max 3)</label>
              
              {/* Image Previews */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                {formData.images.split(',').filter(url => url.trim()).map((url, index) => (
                  <div key={index} className="relative group">
                    <img 
                      src={url.trim()} 
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover rounded border"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <i className="fas fa-times text-xs"></i>
                    </button>
                  </div>
                ))}
              </div>
              
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full p-2 border rounded"
                disabled={formData.images.split(',').filter(url => url.trim()).length >= 3}
              />
              <p className="text-xs text-gray-500 mt-1">
                Upload maksimal 3 gambar. Format: JPG, PNG, atau WebP
              </p>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Density</label>
              <select
                name="density"
                value={formData.density}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              >
                <option value="sepi">Sepi</option>
                <option value="sedang">Sedang</option>
                <option value="ramai">Ramai</option>
              </select>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Busy Hours (comma separated)</label>
              <input
                type="text"
                name="busy_hours"
                value={formData.busy_hours}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                placeholder="16:00-19:00, 10:00-12:00"
              />
            </div>
          </div>
          
          <div className="flex gap-2 mt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-blue-300"
            >
              {isLoading ? 'Saving...' : (editingShop ? 'Update' : 'Add')}
            </button>
            
            {editingShop && (
              <button
                type="button"
                onClick={() => {
                  setEditingShop(null);
                  setImagePreviews([]);
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        
        <div className="bg-gray-50 p-6 rounded shadow-md">
          <h2 className="text-xl font-semibold mb-4">Barbershops List ({barbershops.length})</h2>
          
          {barbershops.length === 0 ? (
            <p>No barbershops found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Address</th>
                    <th className="px-4 py-2 text-left">Rating</th>
                    <th className="px-4 py-2 text-left">Status</th>
                    <th className="px-4 py-2 text-left">Images</th>
                    <th className="px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {barbershops.map((shop) => (
                    <tr key={shop.id} className="border-b">
                      <td className="px-4 py-2">{shop.name}</td>
                      <td className="px-4 py-2">{shop.address}</td>
                      <td className="px-4 py-2">{shop.rating}</td>
                      <td className="px-4 py-2">{shop.status}</td>
                      <td className="px-4 py-2">
                        <div className="flex space-x-1">
                          {shop.images.slice(0, 3).map((image, index) => (
                            <img
                              key={index}
                              src={image}
                              alt={`${shop.name} ${index + 1}`}
                              className="w-10 h-10 object-cover rounded border"
                            />
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-2">
                        <button
                          onClick={() => handleEdit(shop)}
                          className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(shop.id)}
                          className="bg-red-500 text-white px-2 py-1 rounded"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;