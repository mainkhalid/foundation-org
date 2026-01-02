import React, { useState } from 'react';
import { Header } from '../components/shared/Header';
import { MoreHorizontal, Download, Loader, Image } from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

export default function GalleryPage() {
  const [hoveredId, setHoveredId] = useState(null);

  const images = useQuery(api.gallery.getGalleryImages);

  // Loading state
  if (images === undefined) {
    return (
      <>
        <Header
          title="Our Gallery"
          subtitle="Moments captured, memories shared"
          overlayOpacity="bg-opacity-50"
          textColor="text-white"
          accentColor="bg-orange-500"
          height="h-64"
        />
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <Loader className="w-12 h-12 text-orange-500 animate-spin mx-auto mb-4" />
            <p className="text-gray-800 text-lg">Loading gallery...</p>
          </div>
        </div>
      </>
    );
  }

  // Empty state
  if (images.length === 0) {
    return (
      <>
        <Header
          title="Our Gallery"
          subtitle="Moments captured, memories shared"
          overlayOpacity="bg-opacity-50"
          textColor="text-white"
          accentColor="bg-orange-500"
          height="h-64"
        />
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <Image className="w-20 h-20 text-gray-400 mx-auto mb-4" />
            <h2 className="text-gray-800 text-2xl font-bold mb-2">No Images Yet</h2>
            <p className="text-gray-500">The gallery is empty. Check back soon!</p>
          </div>
        </div>
      </>
    );
  }

  const handleDownload = async (url, publicId) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `${publicId || 'image'}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  return (
    <>
      <Header
        title="Our Gallery"
        subtitle="Moments captured, memories shared"
        overlayOpacity="bg-opacity-50"
        textColor="text-white"
        accentColor="bg-orange-500"
        height="h-64"
      />
      
      <div className="min-h-screen bg-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Image count */}
          <div className="mb-8 text-center">
            <p className="text-gray-500 text-sm">
              {images.length} {images.length === 1 ? 'image' : 'images'}
            </p>
          </div>

          {/* Masonry Grid */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {images.map((image) => (
              <div
                key={image._id}
                className="relative break-inside-avoid group cursor-pointer"
                onMouseEnter={() => setHoveredId(image._id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={image.url}
                    alt={`Gallery image ${image.publicId}`}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Overlay on hover */}
                  <div className={`absolute inset-0 bg-black bg-opacity-40 transition-opacity duration-300 ${
                    hoveredId === image._id ? 'opacity-100' : 'opacity-0'
                  }`}>
                    {/* Top right menu */}
                    <button 
                      className="absolute top-3 right-3 bg-white bg-opacity-90 rounded-full p-2 hover:bg-opacity-100 transition"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Add menu functionality here
                      }}
                    >
                      <MoreHorizontal className="w-4 h-4 text-gray-800" />
                    </button>
                    
                    
                    <button 
                      className="absolute bottom-3 right-3 bg-orange-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-orange-600 transition"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(image.url, '_blank');
                      }}
                    >
                      View
                    </button>
                    
                   
                    <button 
                      className="absolute bottom-3 left-3 bg-white bg-opacity-90 rounded-full p-2 hover:bg-opacity-100 transition"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownload(image.url, image.publicId);
                      }}
                    >
                      <Download className="w-4 h-4 text-gray-800" />
                    </button>
                  </div>
                </div>
                
                
                <div className="mt-2 px-2">
                  <p className="text-gray-400 text-xs">
                    {new Date(image.uploadedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}