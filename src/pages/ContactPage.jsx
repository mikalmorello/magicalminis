import ContactForm from '../components/contact/ContactForm'
import PageLayout from '../components/layout/PageLayout'

function ContactPage() {
  return (
    <PageLayout title="Contact">
      <h1 className="page__title">Contact us</h1>
      <p className="page__text">Questions about our tiny treasures? We would love to hear from you.</p>
      <ContactForm />
    </PageLayout>
  )
}

export default ContactPage
