import { useState, useEffect, FormEvent, ChangeEvent, CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

type Project = {
  id: string;
  title: string;
  description: string;
  tech_stack: string[];
  image_url: string | null;
  project_url: string | null;
  github_url: string | null;
  featured: boolean;
  status: string;
  category: string;
  project_date: string | null;
  rating: number;
  ratings_count: number;
  gallery: string[];
  created_at: string;
};

const emptyForm = {
  title: '',
  description: '',
  tech_stack: '',
  image_url: '',
  project_url: '',
  github_url: '',
  featured: false,
  status: 'Completed',
  category: 'ML/AI',
  project_date: '',
  rating: '',
  ratings_count: '',
  gallery: '',
};

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) setProjects(data as Project[]);
  }

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus('');

    const { error } = await supabase.from('projects').insert({
      title: form.title,
      description: form.description,
      tech_stack: form.tech_stack.split(',').map((s) => s.trim()).filter(Boolean),
      image_url: form.image_url || null,
      project_url: form.project_url || null,
      github_url: form.github_url || null,
      featured: form.featured,
      status: form.status,
      category: form.category,
      project_date: form.project_date || null,
      rating: form.rating ? parseFloat(form.rating) : 0,
      ratings_count: form.ratings_count ? parseInt(form.ratings_count) : 0,
      gallery: form.gallery.split(',').map((s) => s.trim()).filter(Boolean),
    });

    setSaving(false);

    if (error) {
      setStatus('Something went wrong: ' + error.message);
      return;
    }

    setStatus('Project added.');
    setForm(emptyForm);
    loadProjects();
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this project?')) return;
    await supabase.from('projects').delete().eq('id', id);
    loadProjects();
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate('/admin');
  }

  return (
    <main style={styles.page}>
      <div style={styles.header}>
        <h1 id="main-content" tabIndex={-1} style={styles.heading}>Admin Dashboard</h1>
        <button type="button" onClick={handleLogout} style={styles.logoutBtn}>Log out</button>
      </div>

      <hr style={{ maxWidth: 800, margin: '2rem auto', borderColor: 'rgb(var(--color-border) / 0.12)' }} />

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="dashboard-title">Title</label>
            <input id="dashboard-title" name="title" value={form.title} onChange={handleChange} style={styles.input} required />
          </div>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="dashboard-tech-stack">Tech stack (comma-separated)</label>
            <input id="dashboard-tech-stack" name="tech_stack" value={form.tech_stack} onChange={handleChange} style={styles.input} placeholder="React, Node.js, Supabase" />
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label} htmlFor="dashboard-description">Description</label>
          <textarea id="dashboard-description" name="description" value={form.description} onChange={handleChange} style={{ ...styles.input, minHeight: 90 }} required />
        </div>

        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="dashboard-status">Status</label>
            <select id="dashboard-status" name="status" value={form.status} onChange={handleChange} style={styles.input}>
              <option value="Completed">Completed</option>
              <option value="In Development">In Development</option>
              <option value="Deployed">Deployed</option>
            </select>
          </div>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="dashboard-category">Category</label>
            <input id="dashboard-category" name="category" value={form.category} onChange={handleChange} style={styles.input} placeholder="ML/AI" />
          </div>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="dashboard-project-date">Date (e.g. 4 May 2026)</label>
            <input id="dashboard-project-date" name="project_date" value={form.project_date} onChange={handleChange} style={styles.input} />
          </div>
        </div>

        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="dashboard-rating">Rating (0–5)</label>
            <input id="dashboard-rating" name="rating" type="number" step="0.1" min="0" max="5" value={form.rating} onChange={handleChange} style={styles.input} />
          </div>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="dashboard-ratings-count">Ratings count</label>
            <input id="dashboard-ratings-count" name="ratings_count" type="number" min="0" value={form.ratings_count} onChange={handleChange} style={styles.input} />
          </div>
        </div>

        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="dashboard-image-url">Image URL (main)</label>
            <input id="dashboard-image-url" name="image_url" value={form.image_url} onChange={handleChange} style={styles.input} placeholder="https://..." />
          </div>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="dashboard-project-url">Live project URL</label>
            <input id="dashboard-project-url" name="project_url" value={form.project_url} onChange={handleChange} style={styles.input} placeholder="https://..." />
          </div>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="dashboard-github-url">GitHub URL</label>
            <input id="dashboard-github-url" name="github_url" value={form.github_url} onChange={handleChange} style={styles.input} placeholder="https://github.com/..." />
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label} htmlFor="dashboard-gallery">Gallery images (comma-separated URLs)</label>
          <input id="dashboard-gallery" name="gallery" value={form.gallery} onChange={handleChange} style={styles.input} placeholder="https://img1.png, https://img2.png" />
        </div>

        <label style={styles.checkboxLabel}>
          <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} />
          Feature this project
        </label>

        {status && <p style={styles.status} role={status.startsWith('Something went wrong') ? 'alert' : 'status'}>{status}</p>}

        <button type="submit" style={styles.submitBtn} disabled={saving}>
          {saving ? 'Adding…' : 'Add project'}
        </button>
      </form>

      <h2 style={styles.subheading}>Existing projects ({projects.length})</h2>
      <div style={styles.list}>
        {projects.map((p) => (
          <div key={p.id} style={styles.listItem}>
            <div>
              <strong style={{ color: 'rgb(var(--color-ink))' }}>{p.title}</strong>
              <p style={{ color: 'rgb(var(--color-ink-secondary))', fontSize: '0.85rem', margin: '4px 0 0' }}>
                {p.tech_stack?.join(', ')}
              </p>
            </div>
            <button type="button" onClick={() => handleDelete(p.id)} style={styles.deleteBtn} aria-label={`Delete ${p.title}`}>Delete</button>
          </div>
        ))}
        {projects.length === 0 && <p style={{ color: 'rgb(var(--color-muted))' }}>No projects yet — add your first one above.</p>}
      </div>
    </main>
  );
}

const styles: { [key: string]: CSSProperties } = {
  page: { minHeight: '100vh', background: 'rgb(var(--color-bg))', color: 'rgb(var(--color-ink))', padding: '2rem', fontFamily: 'Inter, system-ui, sans-serif' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: 800, margin: '0 auto 1.5rem' },
  heading: { color: 'rgb(var(--color-ink))', margin: 0 },
  logoutBtn: { background: 'transparent', border: '1px solid rgb(var(--color-border) / 0.16)', color: 'rgb(var(--color-ink-secondary))', padding: '0.5rem 1rem', borderRadius: 'var(--radius-control)', cursor: 'pointer', minHeight: 44 },
  form: { maxWidth: 800, margin: '0 auto', background: 'rgb(var(--color-card))', border: '1px solid rgb(var(--color-border) / 0.12)', borderRadius: 'var(--radius-card)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' },
  row: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
  field: { flex: 1, minWidth: 200, display: 'flex', flexDirection: 'column' },
  label: { color: 'rgb(var(--color-ink-secondary))', fontSize: '0.85rem', marginBottom: 6 },
  input: { background: 'rgb(var(--color-bg-50))', border: '1px solid rgb(var(--color-control-border))', borderRadius: 'var(--radius-control)', padding: '0.6rem 0.75rem', color: 'rgb(var(--color-ink))', fontSize: '0.9rem', fontFamily: 'inherit' },
  checkboxLabel: { color: 'rgb(var(--color-ink-secondary))', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 8 },
  status: { color: 'rgb(var(--color-success))', fontSize: '0.85rem', margin: 0 },
  submitBtn: { background: 'rgb(var(--color-accent))', color: 'rgb(var(--color-on-accent))', border: 'none', borderRadius: 'var(--radius-control)', padding: '0.7rem', fontWeight: 600, cursor: 'pointer' },
  subheading: { color: 'rgb(var(--color-ink))', maxWidth: 800, margin: '2rem auto 1rem' },
  list: { maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  listItem: { background: 'rgb(var(--color-card))', border: '1px solid rgb(var(--color-border) / 0.12)', borderRadius: 'var(--radius-control)', padding: '0.9rem 1.1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  deleteBtn: { background: 'transparent', border: '1px solid rgb(var(--color-danger) / 0.6)', color: 'rgb(var(--color-danger))', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-control)', cursor: 'pointer', fontSize: '0.85rem', minHeight: 44 },
};
