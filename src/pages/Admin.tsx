import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import type { SiteSettings, HeroSlide, GalleryImage, SocialLink, ContactSubmission } from '../types'
import type { SettingsResponse, SlidesResponse, GalleryResponse, SocialLinksResponse, LeadsResponse, LoginResponse } from '../types/api'
import '../styles/Admin.css'

type TabType = 'settings' | 'slides' | 'gallery' | 'social' | 'leads' | 'password'

function Admin() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<TabType>('settings')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Data states
  const [settings, setSettings] = useState<SiteSettings>({
    site_name: '',
    site_tagline: '',
    logo_url: '',
    address: '',
    phone: '',
    email: '',
    whatsapp: '',
    map_embed_url: '',
    footer_text: '',
    about_text: ''
  })
  const [slides, setSlides] = useState<HeroSlide[]>([])
  const [gallery, setGallery] = useState<GalleryImage[]>([])
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([])
  const [leads, setLeads] = useState<ContactSubmission[]>([])
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })

  useEffect(() => {
    // Check if logged in
    if (!sessionStorage.getItem('adminLoggedIn')) {
      navigate('/admin')
      return
    }
    fetchAllData()
  }, [navigate])

  const fetchAllData = async () => {
    setLoading(true)
    try {
      const [settingsRes, slidesRes, galleryRes, socialRes, leadsRes] = await Promise.all([
        fetch('/api/settings'),
        fetch('/api/slides'),
        fetch('/api/gallery'),
        fetch('/api/social-links'),
        fetch('/api/admin/leads')
      ])

      if (settingsRes.ok) {
        const data: SettingsResponse = await settingsRes.json()
        if (data.data) setSettings(data.data)
      }
      if (slidesRes.ok) {
        const data: SlidesResponse = await slidesRes.json()
        if (data.data) setSlides(data.data)
      }
      if (galleryRes.ok) {
        const data: GalleryResponse = await galleryRes.json()
        if (data.data) setGallery(data.data)
      }
      if (socialRes.ok) {
        const data: SocialLinksResponse = await socialRes.json()
        if (data.data) setSocialLinks(data.data)
      }
      if (leadsRes.ok) {
        const data: LeadsResponse = await leadsRes.json()
        if (data.data) setLeads(data.data)
      }
    } catch (error) {
      console.error('Failed to fetch data:', error)
    }
    setLoading(false)
  }

  const showMessage = (type: string, text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage({ type: '', text: '' }), 3000)
  }

  const handleLogout = () => {
    sessionStorage.removeItem('adminLoggedIn')
    sessionStorage.removeItem('adminUser')
    navigate('/admin')
  }

  const handleSaveSettings = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      })
      if (res.ok) {
        showMessage('success', 'Settings saved successfully!')
      } else {
        showMessage('error', 'Failed to save settings')
      }
    } catch {
      showMessage('error', 'Error saving settings')
    }
    setSaving(false)
  }

  const handleAddSlide = () => {
    setSlides([...slides, {
      id: Date.now(),
      image_url: '',
      title: '',
      subtitle: '',
      sort_order: slides.length + 1,
      is_active: 1
    }])
  }

  const handleSaveSlides = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/slides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slides })
      })
      if (res.ok) {
        showMessage('success', 'Slides saved successfully!')
        fetchAllData()
      } else {
        showMessage('error', 'Failed to save slides')
      }
    } catch {
      showMessage('error', 'Error saving slides')
    }
    setSaving(false)
  }

  const handleDeleteSlide = (id: number) => {
    setSlides(slides.filter(s => s.id !== id))
  }

  const handleAddGallery = () => {
    setGallery([...gallery, {
      id: Date.now(),
      image_url: '',
      title: '',
      sort_order: gallery.length + 1,
      is_active: 1
    }])
  }

  const handleSaveGallery = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ images: gallery })
      })
      if (res.ok) {
        showMessage('success', 'Gallery saved successfully!')
        fetchAllData()
      } else {
        showMessage('error', 'Failed to save gallery')
      }
    } catch {
      showMessage('error', 'Error saving gallery')
    }
    setSaving(false)
  }

  const handleDeleteGallery = (id: number) => {
    setGallery(gallery.filter(g => g.id !== id))
  }

  const handleSaveSocialLinks = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/social-links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ links: socialLinks })
      })
      if (res.ok) {
        showMessage('success', 'Social links saved successfully!')
        fetchAllData()
      } else {
        showMessage('error', 'Failed to save social links')
      }
    } catch {
      showMessage('error', 'Error saving social links')
    }
    setSaving(false)
  }

  const handleAddSocialLink = () => {
    setSocialLinks([...socialLinks, {
      id: Date.now(),
      platform: '',
      url: '',
      icon_class: 'fab fa-link',
      is_active: 1,
      sort_order: socialLinks.length + 1
    }])
  }

  const handleDeleteSocialLink = (id: number) => {
    setSocialLinks(socialLinks.filter(l => l.id !== id))
  }

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showMessage('error', 'New passwords do not match')
      return
    }
    if (passwordData.newPassword.length < 6) {
      showMessage('error', 'Password must be at least 6 characters')
      return
    }

    setSaving(true)
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        })
      })
      if (res.ok) {
        showMessage('success', 'Password changed successfully!')
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      } else {
        const data: LoginResponse = await res.json()
        showMessage('error', data.message || 'Failed to change password')
      }
    } catch {
      showMessage('error', 'Error changing password')
    }
    setSaving(false)
  }

  const socialPlatforms = [
    { name: 'WhatsApp', icon: 'fab fa-whatsapp' },
    { name: 'Instagram', icon: 'fab fa-instagram' },
    { name: 'Facebook', icon: 'fab fa-facebook-f' },
    { name: 'YouTube', icon: 'fab fa-youtube' },
    { name: 'Twitter', icon: 'fab fa-twitter' },
    { name: 'LinkedIn', icon: 'fab fa-linkedin-in' },
    { name: 'Telegram', icon: 'fab fa-telegram' }
  ]

  const tabs = [
    { id: 'settings', label: 'Site Settings', icon: 'fa-cog' },
    { id: 'slides', label: 'Hero Slides', icon: 'fa-images' },
    { id: 'gallery', label: 'Gallery', icon: 'fa-photo-film' },
    { id: 'social', label: 'Social Links', icon: 'fa-share-nodes' },
    { id: 'leads', label: 'Leads', icon: 'fa-users' },
    { id: 'password', label: 'Change Password', icon: 'fa-key' }
  ]

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="loader"></div>
        <p>Loading Admin Panel...</p>
      </div>
    )
  }

  return (
    <div className="admin-panel">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2><i className="fa fa-shield-halved"></i> Admin</h2>
          <button className="close-sidebar" onClick={() => setMobileMenuOpen(false)}>
            <i className="fa fa-times"></i>
          </button>
        </div>
        <nav className="sidebar-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => { setActiveTab(tab.id as TabType); setMobileMenuOpen(false); }}
            >
              <i className={`fa ${tab.icon}`}></i>
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <a href="/" className="view-site-btn" target="_blank">
            <i className="fa fa-external-link"></i> View Site
          </a>
          <button onClick={handleLogout} className="logout-btn">
            <i className="fa fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(true)}>
            <i className="fa fa-bars"></i>
          </button>
          <h1>{tabs.find(t => t.id === activeTab)?.label}</h1>
          <span className="admin-user">
            <i className="fa fa-user-circle"></i>
            {sessionStorage.getItem('adminUser')}
          </span>
        </header>

        {message.text && (
          <div className={`admin-message ${message.type}`}>
            <i className={`fa ${message.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
            {message.text}
          </div>
        )}

        <div className="admin-content">
          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="settings-form">
              <div className="form-section">
                <h3><i className="fa fa-globe"></i> Basic Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Site Name</label>
                    <input
                      type="text"
                      value={settings.site_name}
                      onChange={(e) => setSettings({ ...settings, site_name: e.target.value })}
                      placeholder="Drishti Digital Library"
                    />
                  </div>
                  <div className="form-group">
                    <label>Tagline</label>
                    <input
                      type="text"
                      value={settings.site_tagline}
                      onChange={(e) => setSettings({ ...settings, site_tagline: e.target.value })}
                      placeholder="Self Study Center"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Logo URL</label>
                    <input
                      type="url"
                      value={settings.logo_url}
                      onChange={(e) => setSettings({ ...settings, logo_url: e.target.value })}
                      placeholder="https://example.com/logo.png"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>About Text</label>
                    <textarea
                      value={settings.about_text}
                      onChange={(e) => setSettings({ ...settings, about_text: e.target.value })}
                      placeholder="About your library..."
                      rows={3}
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3><i className="fa fa-address-card"></i> Contact Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      value={settings.phone}
                      onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                      placeholder="+91 8252487551"
                    />
                  </div>
                  <div className="form-group">
                    <label>WhatsApp Number (without +)</label>
                    <input
                      type="text"
                      value={settings.whatsapp}
                      onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                      placeholder="918252487551"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={settings.email}
                      onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                      placeholder="info@drishtilibrary.com"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Address</label>
                    <input
                      type="text"
                      value={settings.address}
                      onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                      placeholder="Main Road, Your City, State - 800001"
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3><i className="fa fa-map-location-dot"></i> Google Map</h3>
                <div className="form-group full-width">
                  <label>Map Embed URL</label>
                  <input
                    type="url"
                    value={settings.map_embed_url}
                    onChange={(e) => setSettings({ ...settings, map_embed_url: e.target.value })}
                    placeholder="https://www.google.com/maps/embed?pb=..."
                  />
                  <small>Go to Google Maps → Share → Embed a map → Copy the src URL from iframe</small>
                </div>
                {settings.map_embed_url && (
                  <div className="map-preview">
                    <iframe
                      src={settings.map_embed_url}
                      width="100%"
                      height="200"
                      style={{ border: 0, borderRadius: '10px' }}
                      allowFullScreen
                      loading="lazy"
                      title="Map Preview"
                    ></iframe>
                  </div>
                )}
              </div>

              <div className="form-section">
                <h3><i className="fa fa-copyright"></i> Footer</h3>
                <div className="form-group full-width">
                  <label>Footer Text</label>
                  <input
                    type="text"
                    value={settings.footer_text}
                    onChange={(e) => setSettings({ ...settings, footer_text: e.target.value })}
                    placeholder="© 2026 Drishti Digital Library. All Rights Reserved."
                  />
                </div>
              </div>

              <button className="save-btn" onClick={handleSaveSettings} disabled={saving}>
                {saving ? <><i className="fa fa-spinner fa-spin"></i> Saving...</> : <><i className="fa fa-save"></i> Save Settings</>}
              </button>
            </div>
          )}

          {/* Slides Tab */}
          {activeTab === 'slides' && (
            <div className="slides-manager">
              <div className="manager-header">
                <button className="add-btn" onClick={handleAddSlide}>
                  <i className="fa fa-plus"></i> Add Slide
                </button>
              </div>
              <div className="slides-list">
                {slides.map((slide, index) => (
                  <div key={slide.id} className="slide-item">
                    <div className="slide-preview">
                      {slide.image_url ? (
                        <img src={slide.image_url} alt={slide.title} />
                      ) : (
                        <div className="no-image"><i className="fa fa-image"></i></div>
                      )}
                    </div>
                    <div className="slide-form">
                      <div className="form-group">
                        <label>Image URL</label>
                        <input
                          type="url"
                          value={slide.image_url}
                          onChange={(e) => {
                            const updated = [...slides]
                            updated[index].image_url = e.target.value
                            setSlides(updated)
                          }}
                          placeholder="https://example.com/image.jpg"
                        />
                      </div>
                      <div className="form-group">
                        <label>Title</label>
                        <input
                          type="text"
                          value={slide.title}
                          onChange={(e) => {
                            const updated = [...slides]
                            updated[index].title = e.target.value
                            setSlides(updated)
                          }}
                          placeholder="Slide Title"
                        />
                      </div>
                      <div className="form-group">
                        <label>Subtitle</label>
                        <input
                          type="text"
                          value={slide.subtitle}
                          onChange={(e) => {
                            const updated = [...slides]
                            updated[index].subtitle = e.target.value
                            setSlides(updated)
                          }}
                          placeholder="Slide Subtitle"
                        />
                      </div>
                      <div className="slide-actions">
                        <label className="toggle-active">
                          <input
                            type="checkbox"
                            checked={slide.is_active === 1}
                            onChange={(e) => {
                              const updated = [...slides]
                              updated[index].is_active = e.target.checked ? 1 : 0
                              setSlides(updated)
                            }}
                          />
                          <span>Active</span>
                        </label>
                        <button className="delete-btn" onClick={() => handleDeleteSlide(slide.id)}>
                          <i className="fa fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="save-btn" onClick={handleSaveSlides} disabled={saving}>
                {saving ? <><i className="fa fa-spinner fa-spin"></i> Saving...</> : <><i className="fa fa-save"></i> Save Slides</>}
              </button>
            </div>
          )}

          {/* Gallery Tab */}
          {activeTab === 'gallery' && (
            <div className="gallery-manager">
              <div className="manager-header">
                <button className="add-btn" onClick={handleAddGallery}>
                  <i className="fa fa-plus"></i> Add Image
                </button>
              </div>
              <div className="gallery-list">
                {gallery.map((image, index) => (
                  <div key={image.id} className="gallery-item-edit">
                    <div className="gallery-preview">
                      {image.image_url ? (
                        <img src={image.image_url} alt={image.title} />
                      ) : (
                        <div className="no-image"><i className="fa fa-image"></i></div>
                      )}
                    </div>
                    <div className="gallery-form">
                      <input
                        type="url"
                        value={image.image_url}
                        onChange={(e) => {
                          const updated = [...gallery]
                          updated[index].image_url = e.target.value
                          setGallery(updated)
                        }}
                        placeholder="Image URL"
                      />
                      <input
                        type="text"
                        value={image.title}
                        onChange={(e) => {
                          const updated = [...gallery]
                          updated[index].title = e.target.value
                          setGallery(updated)
                        }}
                        placeholder="Image Title"
                      />
                      <div className="gallery-actions">
                        <label className="toggle-active">
                          <input
                            type="checkbox"
                            checked={image.is_active === 1}
                            onChange={(e) => {
                              const updated = [...gallery]
                              updated[index].is_active = e.target.checked ? 1 : 0
                              setGallery(updated)
                            }}
                          />
                          <span>Active</span>
                        </label>
                        <button className="delete-btn" onClick={() => handleDeleteGallery(image.id)}>
                          <i className="fa fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="save-btn" onClick={handleSaveGallery} disabled={saving}>
                {saving ? <><i className="fa fa-spinner fa-spin"></i> Saving...</> : <><i className="fa fa-save"></i> Save Gallery</>}
              </button>
            </div>
          )}

          {/* Social Links Tab */}
          {activeTab === 'social' && (
            <div className="social-manager">
              <div className="manager-header">
                <button className="add-btn" onClick={handleAddSocialLink}>
                  <i className="fa fa-plus"></i> Add Social Link
                </button>
              </div>
              <div className="social-list">
                {socialLinks.map((link, index) => (
                  <div key={link.id} className="social-item">
                    <div className="social-icon-preview">
                      <i className={link.icon_class} style={{ fontSize: '2rem', color: 'var(--accent)' }}></i>
                    </div>
                    <div className="social-form">
                      <div className="form-group">
                        <label>Platform</label>
                        <select
                          value={link.platform}
                          onChange={(e) => {
                            const platform = socialPlatforms.find(p => p.name === e.target.value)
                            const updated = [...socialLinks]
                            updated[index].platform = e.target.value
                            updated[index].icon_class = platform?.icon || 'fab fa-link'
                            setSocialLinks(updated)
                          }}
                        >
                          <option value="">Select Platform</option>
                          {socialPlatforms.map(p => (
                            <option key={p.name} value={p.name}>{p.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>URL</label>
                        <input
                          type="url"
                          value={link.url}
                          onChange={(e) => {
                            const updated = [...socialLinks]
                            updated[index].url = e.target.value
                            setSocialLinks(updated)
                          }}
                          placeholder="https://..."
                        />
                      </div>
                      <div className="social-actions">
                        <label className="toggle-active">
                          <input
                            type="checkbox"
                            checked={link.is_active === 1}
                            onChange={(e) => {
                              const updated = [...socialLinks]
                              updated[index].is_active = e.target.checked ? 1 : 0
                              setSocialLinks(updated)
                            }}
                          />
                          <span>Active</span>
                        </label>
                        <button className="delete-btn" onClick={() => handleDeleteSocialLink(link.id)}>
                          <i className="fa fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="save-btn" onClick={handleSaveSocialLinks} disabled={saving}>
                {saving ? <><i className="fa fa-spinner fa-spin"></i> Saving...</> : <><i className="fa fa-save"></i> Save Social Links</>}
              </button>
            </div>
          )}

          {/* Leads Tab */}
          {activeTab === 'leads' && (
            <div className="leads-manager">
              <div className="leads-table-wrapper">
                <table className="leads-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Mobile</th>
                      <th>Shift</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, index) => (
                      <tr key={lead.id}>
                        <td>{index + 1}</td>
                        <td>{lead.name}</td>
                        <td>
                          <a href={`tel:${lead.mobile}`} className="phone-link">
                            {lead.mobile}
                          </a>
                        </td>
                        <td>{lead.shift}</td>
                        <td>{new Date(lead.created_at || '').toLocaleDateString('en-IN')}</td>
                        <td>
                          <a
                            href={`https://wa.me/91${lead.mobile}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="whatsapp-btn"
                          >
                            <i className="fab fa-whatsapp"></i>
                          </a>
                        </td>
                      </tr>
                    ))}
                    {leads.length === 0 && (
                      <tr>
                        <td colSpan={6} className="no-data">No leads yet</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Change Password Tab */}
          {activeTab === 'password' && (
            <div className="password-form">
              <div className="form-section">
                <h3><i className="fa fa-key"></i> Change Password</h3>
                <div className="form-group">
                  <label>Current Password</label>
                  <input
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    placeholder="Enter current password"
                  />
                </div>
                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    placeholder="Enter new password"
                  />
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    placeholder="Confirm new password"
                  />
                </div>
                <button className="save-btn" onClick={handleChangePassword} disabled={saving}>
                  {saving ? <><i className="fa fa-spinner fa-spin"></i> Changing...</> : <><i className="fa fa-key"></i> Change Password</>}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Overlay for mobile */}
      {mobileMenuOpen && <div className="sidebar-overlay" onClick={() => setMobileMenuOpen(false)}></div>}
    </div>
  )
}

export default Admin
