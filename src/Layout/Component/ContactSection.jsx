function ContactSection(){
    return(
        <section id="home" className="min-h-screen bg-pink-50 flex flex-col md:flex-row items-center justify-center px-6 py-12 gap-10">
                    {/* Home-content */}
                    <div className="md:w-1/2">
                        <img
                            src="https://wpcdn.us-east-1.vip.tn-cloud.net/www.hawaiimagazine.com/content/uploads/2020/12/plumeria-2-Eric-Tessmer-Flickr-1024x708.jpg"
                            alt="Plumeria Flower"
                            className="rounded-2xl shadow-xl w-full max-w-md mx-auto"
                        />
                    </div>

                    {/* Home-image */}
                    <div className="md:w-1/2 text-center md:text-left">
                        <h2 className="text-5xl font-bold text-pink-700 mb-4">Welcome to Blossom Boutique!</h2>
                        <p className="text-lg text-gray-700">
                            We're blooming with joy to have you here! 💐 Explore our beautiful Plumeria bouquets and brighten your loved ones' day with nature's finest gifts.
                        </p>
                    </div>
                </section>
    );
}

export default ContactSection; 