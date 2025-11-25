
import Header from "@/src/components/Header"
import ContactForm from "@/src/components/ContactForm"
import NewsletterSection from "@/src/components/Newsletter"
import Footer from "@/src/components/Footer"
export default function Contact() {
    return(
        <div className="w-full min-h-screen flex flex-col items-center">
            <Header title="Contact" linkTitle="Contact us" linkUrl="/contact"/>
            <ContactForm/>
            <NewsletterSection/>
            <Footer/>
        </div>
    )
};
