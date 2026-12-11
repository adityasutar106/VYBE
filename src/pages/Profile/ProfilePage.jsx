import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, LogOut, CheckCircle2, Bell, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { SmartImage } from '../../components/UI/SmartImage';

export function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const { categories, isSeedMode, showToast } = useAppData();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    city: user?.city || 'Mumbai',
    bio: user?.bio || '',
    preferences: user?.preferences || ['Music', 'Festivals'],
  });
  const [notifyDrops, setNotifyDrops] = useState(true);
  const [notifyReminders, setNotifyReminders] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const togglePreference = (catName) => {
    setForm((prev) => {
      const exists = prev.preferences.includes(catName);
      return {
        ...prev,
        preferences: exists
          ? prev.preferences.filter((c) => c !== catName)
          : [...prev.preferences, catName],
      };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) {
      showToast('Name and email cannot be empty', 'info');
      return;
    }
    setSaving(true);
    try {
      await updateProfile(form);
      setSavedNotice(true);
      showToast('Profile details updated');
      setTimeout(() => setSavedNotice(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    showToast('Signed out of VYBE', 'info');
    navigate('/');
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Member Profile
        </h1>
      </div>

      <div className="bg-plum-card border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <SmartImage
            src={user?.avatar}
            alt={user?.fullName || 'Member avatar'}
            className="w-20 h-20 rounded-2xl border border-white/15 shrink-0"
          />
          <div>
            <h2 className="font-display text-2xl font-bold text-white">{form.fullName}</h2>
            <p className="text-sm text-ink-secondary">{form.email}</p>
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-burgundy text-white text-[11px] font-mono uppercase">
              Member since {user?.memberSince || '2026'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-crimson text-crimson-bright hover:bg-crimson hover:text-white text-xs font-semibold transition-colors self-start sm:self-auto"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="bg-plum-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-white">Personal Details</h3>
          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 text-xs text-crimson-bright font-medium">
              <CheckCircle2 className="w-4 h-4" />
              Saved locally
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="prof-name" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
              Full Name
            </label>
            <input
              id="prof-name"
              type="text"
              value={form.fullName}
              onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white focus:outline-none focus:border-crimson"
            />
          </div>

          <div>
            <label htmlFor="prof-email" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
              Email Address
            </label>
            <input
              id="prof-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white focus:outline-none focus:border-crimson"
            />
          </div>

          <div>
            <label htmlFor="prof-phone" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
              Phone Number
            </label>
            <input
              id="prof-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white focus:outline-none focus:border-crimson"
            />
          </div>

          <div>
            <label htmlFor="prof-city" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
              Home City
            </label>
            <input
              id="prof-city"
              type="text"
              value={form.city}
              onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white focus:outline-none focus:border-crimson"
            />
          </div>
        </div>

        <div>
          <label htmlFor="prof-bio" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
            About You
          </label>
          <textarea
            id="prof-bio"
            rows={3}
            value={form.bio}
            onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white focus:outline-none focus:border-crimson resize-none"
          />
        </div>

        <div className="pt-2 border-t border-white/10">
          <span className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-3">
            Preferred Event Categories
          </span>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const selected = form.preferences.includes(cat.slug);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => togglePreference(cat.slug)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    selected
                      ? 'bg-crimson text-white font-semibold'
                      : 'bg-charcoal text-ink-secondary border border-white/10 hover:text-white'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 space-y-3">
          <h4 className="font-display text-base font-bold text-white flex items-center gap-2">
            <Bell className="w-4 h-4 text-crimson-bright" />
            <span>Notification Preferences</span>
          </h4>
          <label className="flex items-center justify-between p-3.5 rounded-xl bg-charcoal border border-white/10 cursor-pointer">
            <span className="text-sm text-white">Early-bird presale &amp; lineup drops</span>
            <input
              type="checkbox"
              checked={notifyDrops}
              onChange={(e) => setNotifyDrops(e.target.checked)}
              className="w-4 h-4 accent-[#A50032]"
            />
          </label>
          <label className="flex items-center justify-between p-3.5 rounded-xl bg-charcoal border border-white/10 cursor-pointer">
            <span className="text-sm text-white">Upcoming event gate &amp; schedule reminders</span>
            <input
              type="checkbox"
              checked={notifyReminders}
              onChange={(e) => setNotifyReminders(e.target.checked)}
              className="w-4 h-4 accent-[#A50032]"
            />
          </label>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-ink-muted flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-crimson-bright" />
            {isSeedMode
              ? 'Stored locally in seed mode; API-ready via PUT /users/profile.'
              : 'Synced with backend profile endpoint (PUT /users/profile).'}
          </p>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-crimson hover:bg-crimson-hover text-white text-sm font-semibold disabled:opacity-60 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
