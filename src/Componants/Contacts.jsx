function Contacts (){
    return(
        <div className="contact-section">
          <div className="contact-glass-card">
              <h2 className="contact-title">Connect With Us</h2>
              <p className="contact-subtitle">Let's bring your 3D printing ideas to life</p>
              
              <div className="social-grid">
                  <a href="https://www.facebook.com/share/1BDSUUrrVs/" target="_blank" rel="noreferrer" className="social-item facebook">
                      <div className="icon-wrapper">
                          <img src="facebook.png" alt="Facebook" className="social-icon-img" />
                      </div>
                      <span>Facebook</span>
                  </a>

                  <a href="https://wa.me/your-number" target="_blank" rel="noreferrer" className="social-item whatsapp">
                      <div className="icon-wrapper">
                          <img src="whats.png" alt="WhatsApp" className="social-icon-img" />
                      </div>
                      <span>WhatsApp</span>
                  </a>

                  <a href="https://www.instagram.com/itqan.3d.printing?igsh=MXQzMDNtb2xmM2xoNA==" target="_blank" rel="noreferrer" className="social-item instagram">
                      <div className="icon-wrapper">
                          <img src="social.png" alt="Instagram" className="social-icon-img" />
                      </div>
                      <span>Instagram</span>
                  </a>
              </div>
          </div>
      </div>
    )
}
export default Contacts;