import PageLayout from '../components/layout/PageLayout'

function ContactPage() {
  return (
    <PageLayout title="Contact">
      <h1 className="page__title">Contact us</h1>
      <p className="page__text">Questions about our tiny treasures? We would love to hear from you.</p>
      {/* The shared form (public/contact-form.js). Messages go to the owner's inbox through Formspree. */}
      <contact-form site="Magical Minis" form-id="xnpvrwzl"></contact-form>
    </PageLayout>
  )
}

export default ContactPage
