// Image utility - generates Unsplash food image URLs based on product category/id
// Since this is a demo, we use curated Unsplash food images

const imageMap = {
  // Pasta
  1: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop',  // pasta
  16: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&h=400&fit=crop',
  29: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=400&fit=crop',

  // Snacks/Cookies
  2: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop',    // cookies
  3: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&h=400&fit=crop',   // chips
  8: 'https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=400&h=400&fit=crop',   // energy bars
  17: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=400&fit=crop',  // puffs
  23: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop',    // trail mix

  // Breakfast
  4: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=400&h=400&fit=crop',  // grains/millet
  9: 'https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?w=400&h=400&fit=crop',  // porridge
  10: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=400&fit=crop', // khichdi
  13: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop',   // upma
  21: 'https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?w=400&h=400&fit=crop', // granola
  25: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=400&h=400&fit=crop', // grain bowl
  27: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=400&fit=crop', // roti

  // Noodles
  5: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=400&fit=crop',  // noodles
  11: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=400&fit=crop',

  // Oils
  6: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop',   // oil
  14: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=400&fit=crop',  // sesame
  26: 'https://images.unsplash.com/photo-1601600593046-76d3e44e18cb?w=400&h=400&fit=crop',  // coconut oil

  // Sweeteners
  7: 'https://images.unsplash.com/photo-1564436872-f6d81182df12?w=400&h=400&fit=crop',    // jaggery
  15: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop',   // coconut sugar
  30: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=400&fit=crop',  // honey

  // Flour
  12: 'https://images.unsplash.com/photo-1620574387735-3624d75b2dbc?w=400&h=400&fit=crop', // flour
  18: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop', // bajra
  19: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop', // ragi flour
  22: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop', // jowar flour

  // Kids
  20: 'https://images.unsplash.com/photo-1559181567-c3190958d3bd?w=400&h=400&fit=crop',  // kids nutrition
  24: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=400&fit=crop', // kids noodles
  28: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop',  // kids cookies
};

const categoryFallbacks = {
  pasta: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop',
  snacks: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop',
  breakfast: 'https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?w=400&h=400&fit=crop',
  noodles: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=400&fit=crop',
  oils: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop',
  sweeteners: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=400&fit=crop',
  flour: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop',
  kids: 'https://images.unsplash.com/photo-1559181567-c3190958d3bd?w=400&h=400&fit=crop',
};

export function getProductImageUrl(id, category) {
  return imageMap[id] || categoryFallbacks[category] || 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=400&h=400&fit=crop';
}

export const categoryImages = {
  noodles: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop',
  pasta: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=400&fit=crop',
  snacks: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=400&fit=crop',
  flour: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=400&fit=crop',
  breakfast: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
  oils: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&h=400&fit=crop',
  sweeteners: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&h=400&fit=crop',
  kids: 'https://images.unsplash.com/photo-1559181567-c3190958d3bd?w=600&h=400&fit=crop',
};
