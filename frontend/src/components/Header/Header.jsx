import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './Header.css';

const Header = () => {
  const [selectedItems, setSelectedItems] = useState({});
  const navigate = useNavigate(); // Initialize navigate function

  const handleCheckboxChange = (category, item) => {
    setSelectedItems(prevState => {
      const updatedCategory = prevState[category] || [];
      if (updatedCategory.includes(item)) {
        return { ...prevState, [category]: updatedCategory.filter(i => i !== item) };
      } else {
        return { ...prevState, [category]: [...updatedCategory, item] };
      }
    });
  };

  const handleItemClick = (category, item) => {
    // Navigate to the detailed page with the item details passed via state
    const itemDetails = {
      category,
      item,
      description: `This is a detailed description for ${item} in the ${category} category.`,
      image: `/images/${item}.jpg`, // Just an example image path
    };

    // Navigate to the "details" page and pass the details
    navigate('/details', { state: itemDetails });
  };

  const renderDropdown = (category, items, links) => (
    <div className="dropdown">
      <button className="dropdown-btn">{category}</button>
      <div className="dropdown-content">
        {items.map((item, index) => (
          <a 
            key={index}
            href={links[item]} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="dropdown-item"
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  );
  

  return (
    <div className='header'>
      <div className="header-left">
        <div className="header-contents">
          <h1>Transform Your Special Day into a Timeless Memory</h1>
          <p>Celebrate your most cherished moments with elegance, sophistication, and love. Let every detail add to the joy, making each moment unforgettable.</p>
        </div>
        <div className='arrange-button'>
          <button>Start Arranging</button>
        </div>
      </div>

      <div className="header-right">
      <div className="dropdown-container">
  {renderDropdown('Budget', ['Low', 'Medium', 'High'], {
    'Low': 'https://www.weddingwire.in/wedding-budget-planner/',
    'Medium': 'https://www.medium.com/',
    'High': 'https://www.highendmagazine.com/'
  })}
  {renderDropdown('Vendors', ['Photographers', 'Caterers', 'Makeup Artists', 'Florists'], {
    'Photographers': 'https://www.photographytalk.com/',
    'Caterers': 'https://www.cateringinsight.com/',
    'Makeup Artists': 'https://www.makeup.com/',
    'Florists': 'https://www.ftd.com/blog/share/how-to-choose-a-florist'
  })}
  {renderDropdown('Event Venues', ['Banquet Halls', 'Wedding Resorts', 'Marriage Gardens'], {
    'Banquet Halls': 'https://www.peerspace.com/',
    'Wedding Resorts': 'https://www.theknot.com/marketplace/wedding-venues',
    'Marriage Gardens': 'https://www.weddingwire.com/'
  })}
  {renderDropdown('Attire', ['Bridal Lehenga', 'Wedding Suits', 'Trousseau Packing'], {
    'Bridal Lehenga': 'https://www.bridallehenga.com/',
    'Wedding Suits': 'https://www.gentlemansgazette.com/',
    'Trousseau Packing': 'https://weddingwishlist.com/'
  })}
  {renderDropdown('Services', ['Wedding Planners', 'Caterers', 'Makeup Artists'], {
    'Wedding Planners': 'https://www.weddingplanners.org/',
    'Caterers': 'https://www.cateringinsight.com/',
    'Makeup Artists': 'https://www.makeup.com/'
  })}
  {renderDropdown('Cake', ['Cake 1', 'Cake 2', 'Cake 3'], {
    'Cake 1': 'https://www.cakes.com/',
    'Cake 2': 'https://www.wilton.com/',
    'Cake 3': 'https://www.allrecipes.com/recipes/276/desserts/cakes/'
  })}
  {renderDropdown('Entertainment', ['DJ', 'Live Band', 'Photobooth'], {
    'DJ': 'https://www.thedjlist.com/',
    'Live Band': 'https://www.weddingwire.com/wedding-bands',
    'Photobooth': 'https://www.snapbar.com/'
  })}
  {renderDropdown('Invitations', ['Invitation Cards', 'Digital Invitations'], {
    'Invitation Cards': 'https://www.paperculture.com/',
    'Digital Invitations': 'https://www.paperlesspost.com/'
  })}
</div>
</div>
    </div>
  );
};

export default Header;
