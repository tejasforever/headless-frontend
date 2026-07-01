import React from 'react';

// This function communicates directly with your XAMPP Custom Post Type tables
async function fetchLocalServicesWithImages() {
  // Includes _embed to pull featured photographs natively alongside standard meta text
  const XAMPP_URL = 'http://localhost/wp-backend/wp-json/wp/v2/projects?per_page=6&_embed';

  try {
    const response = await fetch(XAMPP_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error('Database connection issue: Cannot fetch services collection');
    return response.json();
  } catch (error) {
    console.error("🚨 SERVICES DATA LOOKUP ERROR:", error.message);
    return []; // Returns a clean empty array instead of null to prevent map breaking
  }
}

export default async function Services() {
  const treatments = await fetchLocalServicesWithImages();

  // 🚀 AUTOMATED HEADING LOGIC: Look inside the first available database element block [0] 
  // to extract your custom ACF field text string dynamically
  const firstItem = Array.isArray(treatments) && treatments.length > 0 ? treatments[0] : null;
  const gridSectionTitle = firstItem?.acf?.service_title || "Our Dynamic Content Grid";

  return (
    <section className="py-20 px-6 bg-[#FFFDF9]">
      <div className="max-w-6xl mx-auto">
        
        {/* 🛠️ Dynamic Section Heading - Now displays your custom service_title text string! */}
        <h2 className="text-3xl font-serif font-bold text-center text-stone-800 mb-12">
          {gridSectionTitle}
        </h2>

        {/* Dynamic Evaluation State Box */}
        {!Array.isArray(treatments) || treatments.length === 0 ? (
          <div className="text-center py-12 px-6 border border-dashed border-stone-200 bg-stone-50 rounded-2xl">
            <p className="text-stone-500 italic text-sm">
              No services or project entries found. Make sure you have active published entries inside your custom post types dashboard!
            </p>
          </div>
        ) : (
          /* 3-Column Box Layout Presentation Grid System */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {treatments.map((item) => {
              // SAFE DEFENSIVE ARRAY EXTRACTION: Resolves index array properties securely
              let imageUrl = 'https://unsplash.com'; // Stable backup clinic frame
              
              if (
                item?._embedded && 
                item._embedded['wp:featuredmedia'] && 
                Array.isArray(item._embedded['wp:featuredmedia']) && 
                item._embedded['wp:featuredmedia'][0]
              ) {
                imageUrl = item._embedded['wp:featuredmedia'][0].source_url || imageUrl;
              }

              // Safely handles empty title or description strings to avoid page rendering gaps
              const titleMarkup = item?.title?.rendered || "Untitled Service Element";
              const summaryHtml = item?.excerpt?.rendered || item?.content?.rendered || "<p>No detailed clinical description has been configured for this item yet.</p>";

              return (
                <div 
                  key={item.id || Math.random()} 
                  className="overflow-hidden border border-stone-200/60 rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    {/* Visual Top Graphic / WebP Featured Image Frame */}
                    <div className="w-full h-48 overflow-hidden relative bg-stone-100 border-b border-stone-100">
                      <img 
                        src={imageUrl} 
                        alt="Project visualization media banner"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    {/* Text Context Content Areas */}
                    <div className="p-6">
                      <h3 
                        className="text-xl font-serif font-bold text-stone-800 mb-2 tracking-tight"
                        dangerouslySetInnerHTML={{ __html: titleMarkup }}
                      />
                      
                      <div 
                        className="text-stone-600 text-sm leading-relaxed line-clamp-3 prose prose-stone prose-sm"
                        dangerouslySetInnerHTML={{ __html: summaryHtml }}
                      />
                    </div>
                  </div>

                  {/* ACF Metadata Footer Area - Renders conditional tags dynamically */}
                  {item?.acf?.tech_stack_used && (
                    <div className="p-6 pt-0 mt-auto">
                      <span className="text-xs text-emerald-700 font-semibold bg-emerald-50/70 border border-emerald-100 px-3 py-1 rounded-md inline-block tracking-wide">
                        Modality: {item.acf.tech_stack_used}
                      </span>
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
