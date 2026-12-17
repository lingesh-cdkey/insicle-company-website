import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FiDownload, FiLock, FiLogOut, FiRefreshCw } from 'react-icons/fi';
import PageHero from '../components/common/PageHero';
import Toast from '../components/common/Toast';

export default function AdminPage() {
  const [token, setToken] = useState(() => sessionStorage.getItem('insicle-admin-token') || '');
  const [creds, setCreds] = useState({ email: '', password: '' });
  const [tab, setTab] = useState('contacts');
  const [data, setData] = useState({ contacts: [], demoRequests: [], applications: [] });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const apiBase = import.meta.env.VITE_API_URL || '/api';

  const fetchSubmissions = async (jwt) => {
    setLoading(true);
    try {
      const res = await fetch(`${apiBase}/admin/submissions`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      if (res.status === 401) {
        sessionStorage.removeItem('insicle-admin-token');
        setToken('');
        return;
      }
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || 'Failed to load submissions.');
      setData(json);
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchSubmissions(token);
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${apiBase}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(creds),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || 'Login failed.');
      sessionStorage.setItem('insicle-admin-token', json.token);
      setToken(json.token);
      setToast({ type: 'success', message: 'Signed in to INSICLE Admin.' });
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  const downloadResume = async (filename, originalName) => {
    try {
      const res = await fetch(`${apiBase}/admin/resumes/${encodeURIComponent(filename)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Unable to download resume.');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = originalName || filename;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    }
  };

  return (
    <>
      <Helmet>
        <title>Admin Submissions | INSICLE</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <PageHero
        badge="Protected Portal"
        title="INSICLE Admin Submissions"
        subtitle="Review inbound contact messages, demo requests, and career applications."
        breadcrumbs={[{ label: 'Admin' }]}
      />

      <section className="section-padding bg-white dark:bg-navy-deep">
        <div className="container-shell">
          {!token ? (
            <div className="max-w-md mx-auto card-surface p-8">
              <div className="w-12 h-12 rounded-2xl bg-ice text-royal flex items-center justify-center mb-4 dark:bg-navy-light dark:text-sky">
                <FiLock className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-heading font-bold text-navy dark:text-white mb-4">Admin Sign In</h2>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="admin-email" className="block text-xs font-semibold text-navy dark:text-ice mb-1">
                    Admin Email
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    value={creds.email}
                    onChange={(e) => setCreds({ ...creds, email: e.target.value })}
                    className="w-full rounded-xl border border-sky/30 px-4 py-2.5 text-sm text-navy bg-white dark:bg-navy-deep dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="admin-pass" className="block text-xs font-semibold text-navy dark:text-ice mb-1">
                    Password
                  </label>
                  <input
                    id="admin-pass"
                    type="password"
                    required
                    value={creds.password}
                    onChange={(e) => setCreds({ ...creds, password: e.target.value })}
                    className="w-full rounded-xl border border-sky/30 px-4 py-2.5 text-sm text-navy bg-white dark:bg-navy-deep dark:text-white"
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'contacts', label: `Contacts (${data.contacts.length})` },
                    { key: 'demos', label: `Demo Requests (${data.demoRequests.length})` },
                    { key: 'applications', label: `Applications (${data.applications.length})` },
                  ].map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setTab(item.key)}
                      className={`px-4 py-2 rounded-xl text-xs font-heading font-semibold transition-colors ${
                        tab === item.key
                          ? 'bg-blue-gradient text-white shadow-blue-sm'
                          : 'bg-ice text-navy dark:bg-navy dark:text-ice'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => fetchSubmissions(token)} className="btn-outline py-2 px-4 text-xs">
                    <FiRefreshCw className="w-4 h-4" />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sessionStorage.removeItem('insicle-admin-token');
                      setToken('');
                    }}
                    className="btn-outline py-2 px-4 text-xs"
                  >
                    <FiLogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              <div className="card-surface overflow-x-auto">
                {tab === 'contacts' && (
                  <table className="w-full text-left text-sm">
                    <thead className="bg-ice text-navy dark:bg-navy-light dark:text-white">
                      <tr>
                        <th className="p-4">Name</th>
                        <th className="p-4">Email / Phone</th>
                        <th className="p-4">Service</th>
                        <th className="p-4">Message</th>
                        <th className="p-4">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ice dark:divide-navy-light">
                      {data.contacts.map((c) => (
                        <tr key={c._id}>
                          <td className="p-4 font-semibold text-navy dark:text-white">{c.name}</td>
                          <td className="p-4">
                            {c.email}
                            <br />
                            <span className="text-xs">{c.phone}</span>
                          </td>
                          <td className="p-4">{c.service}</td>
                          <td className="p-4 max-w-xs">{c.message}</td>
                          <td className="p-4 text-xs">{new Date(c.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                      {data.contacts.length === 0 && (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-brand-text">
                            No contact inquiries yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                )}

                {tab === 'demos' && (
                  <table className="w-full text-left text-sm">
                    <thead className="bg-ice text-navy dark:bg-navy-light dark:text-white">
                      <tr>
                        <th className="p-4">Name</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">Phone</th>
                        <th className="p-4">Solution</th>
                        <th className="p-4">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ice dark:divide-navy-light">
                      {data.demoRequests.map((d) => (
                        <tr key={d._id}>
                          <td className="p-4 font-semibold text-navy dark:text-white">{d.name}</td>
                          <td className="p-4">{d.email}</td>
                          <td className="p-4">{d.phone}</td>
                          <td className="p-4">{d.service}</td>
                          <td className="p-4 text-xs">{new Date(d.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                      {data.demoRequests.length === 0 && (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-brand-text">
                            No demo requests yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                )}

                {tab === 'applications' && (
                  <table className="w-full text-left text-sm">
                    <thead className="bg-ice text-navy dark:bg-navy-light dark:text-white">
                      <tr>
                        <th className="p-4">Applicant</th>
                        <th className="p-4">Contact</th>
                        <th className="p-4">Role</th>
                        <th className="p-4">Resume</th>
                        <th className="p-4">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ice dark:divide-navy-light">
                      {data.applications.map((a) => (
                        <tr key={a._id}>
                          <td className="p-4 font-semibold text-navy dark:text-white">{a.name}</td>
                          <td className="p-4">
                            {a.email}
                            <br />
                            <span className="text-xs">{a.phone}</span>
                          </td>
                          <td className="p-4">{a.role}</td>
                          <td className="p-4">
                            <button
                              type="button"
                              onClick={() => downloadResume(a.resumeFileName, a.resumeOriginalName)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal hover:underline dark:text-sky"
                            >
                              <FiDownload className="w-3.5 h-3.5" />
                              <span>{a.resumeOriginalName}</span>
                            </button>
                          </td>
                          <td className="p-4 text-xs">{new Date(a.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                      {data.applications.length === 0 && (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-brand-text">
                            No applications yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
