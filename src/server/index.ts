import { Hono } from 'hono'
import { cors } from 'hono/cors'

type Bindings = {
  DB: D1Database
  ASSETS: { fetch: typeof fetch }
}

const app = new Hono<{ Bindings: Bindings }>()

// Enable CORS
app.use('/api/*', cors())

// Get all site settings
app.get('/api/settings', async (c) => {
  try {
    const { DB } = c.env
    const results = await DB.prepare('SELECT setting_key, setting_value FROM site_settings').all()
    
    const settings: Record<string, string> = {}
    results.results?.forEach((row: any) => {
      settings[row.setting_key] = row.setting_value
    })
    
    return c.json({ success: true, data: settings })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to fetch settings' }, 500)
  }
})

// Get hero slides
app.get('/api/slides', async (c) => {
  try {
    const { DB } = c.env
    const results = await DB.prepare(
      'SELECT * FROM hero_slides ORDER BY sort_order ASC'
    ).all()
    
    return c.json({ success: true, data: results.results })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to fetch slides' }, 500)
  }
})

// Get gallery images
app.get('/api/gallery', async (c) => {
  try {
    const { DB } = c.env
    const results = await DB.prepare(
      'SELECT * FROM gallery_images ORDER BY sort_order ASC'
    ).all()
    
    return c.json({ success: true, data: results.results })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to fetch gallery' }, 500)
  }
})

// Get social links
app.get('/api/social-links', async (c) => {
  try {
    const { DB } = c.env
    const results = await DB.prepare(
      'SELECT * FROM social_links ORDER BY sort_order ASC'
    ).all()
    
    return c.json({ success: true, data: results.results })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to fetch social links' }, 500)
  }
})

// Submit contact form
app.post('/api/contact', async (c) => {
  try {
    const { DB } = c.env
    const body = await c.req.json()
    const { name, mobile, shift, message } = body
    
    await DB.prepare(
      'INSERT INTO contact_submissions (name, mobile, shift, message) VALUES (?, ?, ?, ?)'
    ).bind(name, mobile, shift, message || '').run()
    
    return c.json({ success: true, message: 'Form submitted successfully' })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to submit form' }, 500)
  }
})

// Admin login
app.post('/api/admin/login', async (c) => {
  try {
    const { DB } = c.env
    const body = await c.req.json()
    const { username, password } = body
    
    const user = await DB.prepare(
      'SELECT * FROM admin_users WHERE username = ? AND password = ?'
    ).bind(username, password).first()
    
    if (user) {
      return c.json({ success: true, message: 'Login successful' })
    } else {
      return c.json({ success: false, message: 'Invalid username or password' }, 401)
    }
  } catch (error) {
    return c.json({ success: false, message: 'Login failed' }, 500)
  }
})

// Get leads (admin)
app.get('/api/admin/leads', async (c) => {
  try {
    const { DB } = c.env
    const results = await DB.prepare(
      'SELECT * FROM contact_submissions ORDER BY created_at DESC'
    ).all()
    
    return c.json({ success: true, data: results.results })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to fetch leads' }, 500)
  }
})

// Save settings (admin)
app.post('/api/admin/settings', async (c) => {
  try {
    const { DB } = c.env
    const settings = await c.req.json()
    
    for (const [key, value] of Object.entries(settings)) {
      await DB.prepare(
        'UPDATE site_settings SET setting_value = ?, updated_at = CURRENT_TIMESTAMP WHERE setting_key = ?'
      ).bind(value as string, key).run()
    }
    
    return c.json({ success: true, message: 'Settings saved successfully' })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to save settings' }, 500)
  }
})

// Save slides (admin)
app.post('/api/admin/slides', async (c) => {
  try {
    const { DB } = c.env
    const { slides } = await c.req.json()
    
    // Delete all existing slides
    await DB.prepare('DELETE FROM hero_slides').run()
    
    // Insert new slides
    for (const slide of slides) {
      await DB.prepare(
        'INSERT INTO hero_slides (image_url, title, subtitle, sort_order, is_active) VALUES (?, ?, ?, ?, ?)'
      ).bind(slide.image_url, slide.title, slide.subtitle || '', slide.sort_order, slide.is_active).run()
    }
    
    return c.json({ success: true, message: 'Slides saved successfully' })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to save slides' }, 500)
  }
})

// Save gallery (admin)
app.post('/api/admin/gallery', async (c) => {
  try {
    const { DB } = c.env
    const { images } = await c.req.json()
    
    // Delete all existing images
    await DB.prepare('DELETE FROM gallery_images').run()
    
    // Insert new images
    for (const image of images) {
      await DB.prepare(
        'INSERT INTO gallery_images (image_url, title, sort_order, is_active) VALUES (?, ?, ?, ?)'
      ).bind(image.image_url, image.title || '', image.sort_order, image.is_active).run()
    }
    
    return c.json({ success: true, message: 'Gallery saved successfully' })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to save gallery' }, 500)
  }
})

// Save social links (admin)
app.post('/api/admin/social-links', async (c) => {
  try {
    const { DB } = c.env
    const { links } = await c.req.json()
    
    // Delete all existing links
    await DB.prepare('DELETE FROM social_links').run()
    
    // Insert new links
    for (const link of links) {
      await DB.prepare(
        'INSERT INTO social_links (platform, url, icon_class, is_active, sort_order) VALUES (?, ?, ?, ?, ?)'
      ).bind(link.platform, link.url, link.icon_class, link.is_active, link.sort_order).run()
    }
    
    return c.json({ success: true, message: 'Social links saved successfully' })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to save social links' }, 500)
  }
})

// Change password (admin)
app.post('/api/admin/change-password', async (c) => {
  try {
    const { DB } = c.env
    const { currentPassword, newPassword } = await c.req.json()
    
    // Verify current password
    const user = await DB.prepare(
      'SELECT * FROM admin_users WHERE password = ?'
    ).bind(currentPassword).first()
    
    if (!user) {
      return c.json({ success: false, message: 'Current password is incorrect' }, 400)
    }
    
    // Update password
    await DB.prepare(
      'UPDATE admin_users SET password = ? WHERE id = ?'
    ).bind(newPassword, (user as any).id).run()
    
    return c.json({ success: true, message: 'Password changed successfully' })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to change password' }, 500)
  }
})

// Serve static assets and SPA fallback
app.get('*', async (c) => {
  return c.env.ASSETS.fetch(c.req.raw)
})

export default app
