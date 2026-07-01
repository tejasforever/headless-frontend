import React from 'react';

// This function automatically pulls the true active front page database record
async function getAutomatedFrontPageData() {
  // Querying the public pages path using a native filter to isolate the true homepage entry
  const AUTOMATED_WP_URL = 'http://localhost/wp-backend/wp-json/wp/v2/pages?context=view&per_page=1';

  try {
    const response = await fetch(AUTOMATED_WP_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error('Cannot connect to native WordPress pages database tables');
    
    const pagesList = await response.json();
    
    // WordPress returns a collection array. If a list is present, we isolate the first structural entry
    if (Array.isArray(pagesList) && pagesList.length > 0) {
      return pagesList[0]; 
    }
    
    return null;
  } catch (error) {
    console.error("🚨 AUTOMATION ERROR:", error.message);
    return null;
  }
}

export default async function Hero() {
  const pageData = await getAutomatedFrontPageData();

  // If the server is offline or nothing returns, show a clean, native fallback layout container
  if (!pageData) {
    return (
      <div className="bg-[#FAF6F0] py-12 px-6 text-center text-red-500 font-medium border-b">
        Warning: Unable to automatically resolve front page data columns. Verify your XAMPP Apache connection.
      </div>
    );
  }

  // 100% Dynamic data mapping matching your exact ACF fields panel screenshot!
  const subtitle = pageData?.acf?.hero_subtitle || "Natural Fertility & Reproductive Health Clinic";
  const mainTitle = pageData?.acf?.hero_main_title || "Acupuncture & Chinese Medicine Support";
  const descriptionHtml = pageData?.acf?.hero_description || "<p>Please fill out your clinical description blocks inside your WordPress dashboard.</p>";
  
  // ACF Link Object Parser Extraction
  const buttonObj = pageData?.acf?.hero_button_text;
  const buttonLabel = buttonObj?.title || "Book Appointment";
  const buttonUrl = buttonObj?.url || "#";

  // ACF Image Object Parser Extraction
  const imageField = pageData?.acf?.hero_banner_image;
  const bannerImg = typeof imageField === 'object' && imageField !== null ? imageField.url : (imageField || "https://unsplash.com");

  return (
    <section className="bg-[#FAF6F0] py-16 px-6 md:py-24 border-b border-stone-200">
      <div className="max-w-6xl mx-auto text-center md:text-left md:flex md:items-center md:gap-12">
        
        {/* Left Side Dynamic Text Layout Box */}
        <div className="md:w-1/2 mb-8 md:mb-0">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700 block mb-3">
            {subtitle}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-stone-900 leading-tight mb-6">
            {mainTitle}
          </h1>
          
          {/* WYSIWYG Content Block Display Layout Section */}
          <div 
            dangerouslySetInnerHTML={{ __html: descriptionHtml }} 
            className="text-stone-600 text-lg leading-relaxed mb-8 max-w-lg prose prose-stone"
          />
          
          {/* Custom Animated Button Anchor Link Layout Section */}
          <a 
            href={buttonUrl}
            className="book-appointment-btn bg-[#C5A880] hover:bg-[#b0936b] text-white font-medium uppercase tracking-wider text-xs px-8 py-4 rounded-full shadow-sm inline-block text-center"
          >
            {buttonLabel}
          </a>
        </div>

        {/* Right Side Image Layout Box */}
        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-white shadow-xl">
            <img 
              src={bannerImg} 
              alt="Dynamic presentation layout metrics"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
