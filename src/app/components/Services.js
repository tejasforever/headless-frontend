import React from 'react';

async function fetchLocalServicesWithImages() {
  // Make sure you include the _embed parameter to pull media attachments
  const XAMPP_URL = 'http://localhost/wp-backend/wp-json/wp/v2/projects?per_page=6&_embed';

  try {
    const response = await fetch(XAMPP_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error('Database connection issue');
    return response.json();
  } catch (error) {
    console.error("XAMPP Media Link Error:", error);
    return [];
  }
}

export default async function Services() {
  const treatments = await fetchLocalServicesWithImages();

  return (
    <section className="py-20 px-6 bg-[#FFFDF9]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-serif font-bold text-center text-stone-800 mb-12">
          Our Dynamic Content Grid
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {treatments.map((item) => {
            // FIXED EXTRACTION: Digging inside the first item index array [0] safely
            let imageUrl = 'https://unsplash.com'; // Default backup photo
            
            if (item._embedded && item._embedded['wp:featuredmedia'] && item._embedded['wp:featuredmedia'][0]) {
              imageUrl = item._embedded['wp:featuredmedia'][0].source_url;
            }

            return (
              <div 
                key={item.id} 
                className="overflow-hidden border border-stone-200/60 rounded-2xl bg-white shadow-sm hover:shadow-md transition duration-300 flex flex-col"
              >
                {/* Visual Top Image Layer Section */}
                <div className="w-full h-48 overflow-hidden relative bg-stone-100">
                  <img 
                    src={imageUrl} 
                    alt="Project media banner"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content Card Body Section */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 
                      className="text-xl font-serif font-bold text-stone-800 mb-2"
                      dangerouslySetInnerHTML={{ __html: item.title.rendered }}
                    />
                    
                    <div 
                      className="text-stone-600 text-sm leading-relaxed mb-4 line-clamp-3"
                      dangerouslySetInnerHTML={{ __html: item.excerpt?.rendered || item.content?.rendered }}
                    />
                  </div>

                  {item.acf?.tech_stack_used && (
                    <div className="mt-4">
                      <span className="text-xs text-emerald-700 font-medium bg-emerald-50 px-3 py-1 rounded-md inline-block">
                        Tag: {item.acf.tech_stack_used}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
