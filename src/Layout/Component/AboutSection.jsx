function AboutSection(){
  return (
    <section id="about" className="min-h-screen bg-gradient-to-r from-pink-300 via-pink-300 to-pink-200 flex flex-col md:flex-row items-center justify-center px-6 py-12 gap-10">
      <div className="md:w-1/2 text-center md:text-left">

      {/* title name */}
        <h2 className="text-4xl font-bold text-pink-800 mb-4">About Our Flowers</h2>  

        {/* Aboutcontent */}
        <p className="text-gray-700 text-lg">
          At Blossom Boutique, we create magic with every bouquet! 🌷
          From roses to plumeria to tulips, our blooms are hand-picked with love and designed for every special moment in your life.
        </p>
      </div>
      <div className="md:w-1/2">
        <img
          src="https://flowercoast.co.uk/wp-content/uploads/2024/08/img_1544-1.jpg"
          alt="Flower Collection"
          className="rounded-2xl shadow-lg w-full max-w-md mx-auto"
        />
      </div>
    </section>
  );
}

export default AboutSection;
