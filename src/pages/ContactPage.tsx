import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";

export default function ContactPage() {
  return (
    <>
      <HeroBillboard
        tag="Your Adventure Awaits!"
        title="Ready to Make a Splash? Contact Us!"
        description="Whether you're curious about our thrilling slides, relaxing rivers, or planning a group visit, the AquaPulse team is eager to assist. Reach out today and let's start planning your perfect day of fun!"
        primaryButton={{"text":"Send Us a Message","href":"#contact-form"}}
        secondaryButton={{"text":"View Our FAQs","href":"/faq"}}
        imageSrc="https://images.unsplash.com/photo-1579547621008-0417387431e6?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />
      <ContactSplitForm
        tag="Connect with AquaPulse"
        title="Your Ultimate Summer Escape Starts Here!"
        description="Have a question about tickets, events, or just want to share your excitement? We're thrilled to hear from you! Reach out and let's make your AquaPulse experience unforgettable."
        inputs={[{"name":"name","type":"text","placeholder":"Your Full Name","required":true},{"name":"email","type":"email","placeholder":"Your Email Address","required":true},{"name":"subject","type":"text","placeholder":"Subject (e.g., Ticket Inquiry, Group Booking)"}]}
        textarea={{"name":"message","placeholder":"Tell us how we can help make your day amazing!","rows":5,"required":true}}
        buttonText="Send Your Message"
        imageSrc="https://images.unsplash.com/photo-1629854580007-4e0e5b3b0b0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
      />
    </>
  );
}
