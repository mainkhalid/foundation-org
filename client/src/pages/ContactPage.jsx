import React from 'react'
import { Header } from '../components/shared/Header'
import ContactSection from '../components/ContactSection'

const ContactPage = () => {
  return (
   <>
    <Header 
      title="Contact Us"
      subtitle="We'd love to hear from you"
      overlayOpacity="bg-opacity-50"
      textColor="text-white"
      accentColor="bg-green-500"
    />
    <ContactSection />
    
   </>
  )
}

export default ContactPage
