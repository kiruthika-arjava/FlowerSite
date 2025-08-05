import Header from "../Component/Header";
import AboutSection from "../Component/AboutSection";
import ContactSection from "../Component/contactSection";
import Footer from "../Component/Footer";

function Page() {
    return (
        <div className="flex flex-col min-h-screen font-sans">
            <Header />

            <main className="flex-grow">
                <ContactSection/>
                <AboutSection />
            </main>
            
            <Footer />
        </div>
    );
}


export default Page;
