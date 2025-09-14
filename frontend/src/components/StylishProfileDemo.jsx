import React, { useState } from 'react';
import StylishProfile from './StylishProfile';

const StylishProfileDemo = () => {
  // Mock user data
  const [user] = useState({
    id: 1,
    first_name: 'Shijin',
    last_name: 'Thomas',
    role: 'architect',
    email: 'shijin@example.com',
    avatar_url: null
  });

  // Mock profile data
  const [profile, setProfile] = useState({
    specialization: 'Residential & Commercial Architecture',
    experience_years: '8',
    email: 'shijin@example.com',
    phone: '+1 (555) 123-4567',
    city: 'New York, NY',
    avg_rating: 4.8,
    review_count: 24
  });

  // Mock reviews data
  const [reviews] = useState([
    {
      id: 1,
      author: 'Sarah Johnson',
      rating: 5,
      comment: 'Excellent work! Shijin designed our dream home and exceeded all expectations. Highly professional and creative.',
      created_at: '2024-01-15T10:30:00Z'
    },
    {
      id: 2,
      author: 'Mike Chen',
      rating: 5,
      comment: 'Outstanding architect with great attention to detail. The commercial building design was perfect for our needs.',
      created_at: '2024-01-10T14:20:00Z'
    },
    {
      id: 3,
      author: 'Emily Davis',
      rating: 4,
      comment: 'Very professional and responsive. The renovation design transformed our space beautifully.',
      created_at: '2024-01-05T09:15:00Z'
    }
  ]);

  const handleSave = (e) => {
    e.preventDefault();
    console.log('Saving profile:', profile);
    // Simulate save delay
    return new Promise(resolve => {
      setTimeout(() => {
        console.log('Profile saved successfully!');
        resolve();
      }, 1000);
    });
  };

  const handleReset = () => {
    console.log('Resetting profile...');
    // Reset to original values
    setProfile({
      specialization: 'Residential & Commercial Architecture',
      experience_years: '8',
      email: 'shijin@example.com',
      phone: '+1 (555) 123-4567',
      city: 'New York, NY',
      avg_rating: 4.8,
      review_count: 24
    });
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ 
          textAlign: 'center', 
          marginBottom: '30px',
          color: '#2d3748',
          fontSize: '2.5rem',
          fontWeight: '800'
        }}>
          Stylish Profile Demo
        </h1>
        
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '20px',
          marginBottom: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ margin: '0 0 15px 0', color: '#4a5568' }}>Features:</h2>
          <ul style={{ color: '#718096', lineHeight: '1.6' }}>
            <li>✨ <strong>View Mode:</strong> Clean, professional display of profile information</li>
            <li>✏️ <strong>Edit Mode:</strong> Click "Edit Profile" to modify details</li>
            <li>📷 <strong>Profile Picture:</strong> Upload and display avatar images</li>
            <li>⭐ <strong>Rating Display:</strong> Beautiful star ratings and review count</li>
            <li>📱 <strong>Responsive:</strong> Works perfectly on all screen sizes</li>
            <li>🎨 <strong>Modern Design:</strong> Gradient backgrounds and smooth animations</li>
          </ul>
        </div>

        <StylishProfile
          user={user}
          profile={profile}
          setProfile={setProfile}
          onSave={handleSave}
          onReset={handleReset}
          loading={false}
          saving={false}
          reviews={reviews}
          reviewCount={profile.review_count}
          avgRating={profile.avg_rating}
        />
      </div>
    </div>
  );
};

export default StylishProfileDemo;



