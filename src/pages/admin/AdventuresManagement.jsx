import { useEffect, useMemo, useState } from 'react'
import { Plus, Search, Pencil, Trash2, Eye, EyeOff, CalendarDays, MapPin, X, Upload, RefreshCw } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import { getAdventures, saveAdventure, deleteAdventure } from '../../services/admin/adventureService'

const emptyForm = { id: '', title: '', destination: '', category: 'Weekend Escape', month: '', date: '', start_date: '', end_date: '', duration: '', location: '', availability: 'Registration open', description: '', image: '', price: '', capacity: '', status: 'draft', itinerary: '', inclusions: '' }
const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export default function AdventuresManagement() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [file, setFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const load = async () => { setLoading(true); setError(''); try { setItems(await getAdventures()) } catch (e) { setError(e.message || 'Could not load adventures.') } finally { setLoading(false) } }
  useEffect(() => { load() }, [])
  const filtered = useMemo(() => items.filter(x => `${x.title} ${x.destination} ${x.location}`.toLowerCase().includes(query.toLowerCase())), [items, query])
  const openNew = () => { setForm(emptyForm); setFile(null); setError(''); setModal(true) }
  const openEdit = (item) => { setForm({ ...emptyForm, ...item, price: item.price ?? '', capacity: item.capacity ?? '', itinerary: Array.isArray(item.itinerary) ? item.itinerary.join('\n') : '', inclusions: Array.isArray(item.inclusions) ? item.inclusions.join('\n') : '' }); setFile(null); setError(''); setModal(true) }
  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value, ...(key === 'title' && !prev.id ? { id: slugify(value) } : {}) }))
  const submit = async (e) => {
    e.preventDefault(); setSaving(true); setError(''); setNotice('')
    try {
      const payload = { ...form, id: form.id || slugify(form.title), price: form.price === '' ? null : Number(form.price), capacity: form.capacity === '' ? null : Number(form.capacity), itinerary: form.itinerary.split('\n').map(s => s.trim()).filter(Boolean), inclusions: form.inclusions.split('\n').map(s => s.trim()).filter(Boolean) }
      if (!payload.title || !payload.destination || !payload.location || !payload.description) throw new Error('Complete the title, destination, location and description fields.')
      const saved = await saveAdventure(payload, file)
      setItems(prev => [saved, ...prev.filter(x => x.id !== saved.id)])
      setModal(false); setNotice('Adventure saved successfully.')
    } catch (e) { setError(e.message || 'Unable to save adventure.') } finally { setSaving(false) }
  }
  const remove = async (item) => { if (!window.confirm(`Delete “${item.title}”? This cannot be undone.`)) return; try { await deleteAdventure(item.id); setItems(prev => prev.filter(x => x.id !== item.id)); setNotice('Adventure deleted.') } catch (e) { setError(e.message || 'Unable to delete adventure.') } }

  return <AdminLayout>
    <main className="admin-page adventure-admin">
      <div className="adventure-admin__heading"><div><span className="admin-eyebrow">CONTENT MANAGEMENT</span><h1>Adventures</h1><p>Create and manage the experiences displayed on the Zuri website.</p></div><button className="admin-primary-btn" onClick={openNew}><Plus size={17}/> New adventure</button></div>
      <div className="adventure-admin__toolbar"><label><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search adventures..."/></label><button className="admin-secondary-btn" onClick={load}><RefreshCw size={16}/> Refresh</button></div>
      {error && !modal && <div className="admin-alert admin-alert--error">{error}</div>}{notice && <div className="admin-alert admin-alert--success">{notice}</div>}
      <section className="adventure-admin__grid">
        {loading ? <div className="admin-empty">Loading adventures...</div> : filtered.length ? filtered.map(item => <article className="adventure-admin__card" key={item.id}>
          <div className="adventure-admin__image">{item.image ? <img src={item.image} alt=""/> : <div className="adventure-admin__image-placeholder"><CalendarDays size={30}/></div>}<span className={`adventure-status adventure-status--${item.status}`}>{item.status}</span></div>
          <div className="adventure-admin__card-body"><div className="adventure-admin__category">{item.category || 'Adventure'}</div><h2>{item.title}</h2><p><MapPin size={14}/>{item.location || item.destination}</p><p><CalendarDays size={14}/>{item.date || item.month || 'Date to be announced'}</p><div className="adventure-admin__card-footer"><span>{item.price == null ? 'Price TBC' : `${item.price} (currency to confirm)`}</span><div><button title="Edit" onClick={() => openEdit(item)}><Pencil size={16}/></button><button title={item.status === 'published' ? 'Unpublish' : 'Publish'} onClick={async () => { try { const updated = await saveAdventure({ ...item, status: item.status === 'published' ? 'draft' : 'published' }); setItems(prev => prev.map(x => x.id === item.id ? updated : x)) } catch(e) { setError(e.message) } }}>{item.status === 'published' ? <EyeOff size={16}/> : <Eye size={16}/>}</button><button title="Delete" onClick={() => remove(item)}><Trash2 size={16}/></button></div></div></div>
        </article>) : <div className="admin-empty">No adventures found. Create your first adventure to get started.</div>}
      </section>
      {modal && <div className="adventure-modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setModal(false) }}><form className="adventure-modal" onSubmit={submit}><div className="adventure-modal__header"><div><span className="admin-eyebrow">ADVENTURE DETAILS</span><h2>{form.id && items.some(x => x.id === form.id) ? 'Edit adventure' : 'Create adventure'}</h2></div><button type="button" onClick={() => setModal(false)} aria-label="Close"><X/></button></div>
        {error && <div className="admin-alert admin-alert--error">{error}</div>}
        <div className="adventure-form-grid">
          <label>Adventure title *<input required value={form.title} onChange={e => update('title', e.target.value)} placeholder="e.g. Nyanga Escape"/></label>
          <label>URL identifier *<input required value={form.id} onChange={e => update('id', slugify(e.target.value))} placeholder="nyanga-escape"/></label>
          <label>Destination *<input required value={form.destination} onChange={e => update('destination', e.target.value)}/></label>
          <label>Category<select value={form.category} onChange={e => update('category', e.target.value)}><option>Day Trip</option><option>Weekend Escape</option><option>Multi-Day Adventure</option><option>Community Event</option></select></label>
          <label>Start date<input type="date" value={form.start_date || ''} onChange={e => update('start_date', e.target.value)}/></label>
          <label>End date<input type="date" value={form.end_date || ''} onChange={e => update('end_date', e.target.value)}/></label>
          <label>Display date / month<input value={form.date || ''} onChange={e => update('date', e.target.value)} placeholder="e.g. April 2027"/></label>
          <label>Duration<input value={form.duration || ''} onChange={e => update('duration', e.target.value)} placeholder="4 Days, 3 Nights"/></label>
          <label>Location *<input required value={form.location || ''} onChange={e => update('location', e.target.value)}/></label>
          <label>Price (optional)<input type="number" min="0" step="0.01" value={form.price ?? ''} onChange={e => update('price', e.target.value)} placeholder="Leave blank until confirmed"/></label>
          <label>Capacity (optional)<input type="number" min="1" value={form.capacity ?? ''} onChange={e => update('capacity', e.target.value)}/></label>
          <label>Registration availability<input value={form.availability || ''} onChange={e => update('availability', e.target.value)}/></label>
          <label className="adventure-form-grid__full">Description *<textarea required rows="3" value={form.description || ''} onChange={e => update('description', e.target.value)}/></label>
          <label className="adventure-form-grid__full">Cover photograph<input type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] || null)}/><small><Upload size={13}/> Uploads to the Supabase adventure-images bucket.</small></label>
          <label className="adventure-form-grid__full">Itinerary (one item per line)<textarea rows="3" value={form.itinerary || ''} onChange={e => update('itinerary', e.target.value)}/></label>
          <label className="adventure-form-grid__full">What's included (one item per line)<textarea rows="3" value={form.inclusions || ''} onChange={e => update('inclusions', e.target.value)}/></label>
          <label>Status<select value={form.status || 'draft'} onChange={e => update('status', e.target.value)}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label>
        </div>
        <div className="adventure-modal__actions"><button type="button" className="admin-secondary-btn" onClick={() => setModal(false)}>Cancel</button><button disabled={saving} className="admin-primary-btn">{saving ? 'Saving...' : 'Save adventure'}</button></div>
      </form></div>}
    </main>
  </AdminLayout>
}
