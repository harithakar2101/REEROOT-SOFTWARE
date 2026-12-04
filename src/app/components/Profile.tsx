import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { User, Mail, Phone, MapPin, Building2, Package, TrendingUp, FileText, Save, CheckCircle2, UserCircle } from "lucide-react";
import { authService } from "../services/authService";
import type { User as UserType } from "../services/authService";

export function Profile() {
  const [searchParams] = useSearchParams();
  const isNewUser = searchParams.get('new') === 'true';
  const [user, setUser] = useState<UserType | null>(null);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Form fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [company, setCompany] = useState("");

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setName(currentUser.name);
      setPhone(currentUser.phone || "");
      setAddress(currentUser.address || "");
      setCompany(currentUser.company || "");
    }
  }, []);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      const result = authService.updateProfile({
        name,
        phone,
        address,
        company: company || undefined,
      });

      if (result.success && result.user) {
        setUser(result.user);
        setEditing(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
      setSaving(false);
    }, 500);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Welcome Banner for new users */}
        {isNewUser && (
          <div className="mb-6 p-6 bg-gradient-to-r from-blue-500 via-cyan-500 to-sky-500 rounded-2xl shadow-xl">
            <div className="flex items-center gap-4 text-white">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-1">Welcome to REEROOT!</h2>
                <p className="text-blue-50 text-sm">Your account has been created successfully. Complete your profile below.</p>
              </div>
            </div>
          </div>
        )}

        {/* Profile Card */}
        <div className="backdrop-blur-xl bg-white/80 rounded-3xl shadow-2xl border border-white/50 p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <User className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
                <p className="text-slate-600 text-sm mt-1">{user.email}</p>
                <div className="mt-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    user.role === 'admin'
                      ? 'bg-purple-100 text-purple-700'
                      : user.role === 'customer'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    <UserCircle className="w-3 h-3 mr-1" />
                    {user.role === 'admin' ? 'Admin' : user.role === 'customer' ? 'Customer' : 'Printing Industry'}
                  </span>
                </div>
              </div>
            </div>

            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all hover:scale-105"
              >
                Edit Profile
              </button>
            )}
          </div>

          {/* Profile Information */}
          <div className="space-y-6">
            {/* Common Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Full Name
                </label>
                {editing ? (
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                  />
                ) : (
                  <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900">{user.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email Address
                </label>
                <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900">{user.email}</p>
                <p className="text-xs text-slate-500 mt-1">Email cannot be changed</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Phone Number
                </label>
                {editing ? (
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                  />
                ) : (
                  <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900">{user.phone || 'Not provided'}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  <UserCircle className="w-4 h-4 inline mr-2" />
                  Account Type
                </label>
                <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900 capitalize">
                  {user.role === 'printing_industry' ? 'Printing Industry' : user.role}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-2" />
                Address
              </label>
              {editing ? (
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={2}
                  className="w-full px-4 py-3 bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-none"
                />
              ) : (
                <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900">{user.address || 'Not provided'}</p>
              )}
            </div>

            {/* Role-specific fields */}
            {user.role === 'printing_industry' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <Building2 className="w-4 h-4 inline mr-2" />
                    Company Name
                  </label>
                  {editing ? (
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-4 py-3 bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                    />
                  ) : (
                    <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900">{user.company || 'Not provided'}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      <Package className="w-4 h-4 inline mr-2" />
                      Waste Type
                    </label>
                    <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900 text-sm">{user.wasteType || 'Not specified'}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      <TrendingUp className="w-4 h-4 inline mr-2" />
                      Monthly Volume
                    </label>
                    <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900 text-sm">{user.monthlyVolume || 'Not specified'}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      <FileText className="w-4 h-4 inline mr-2" />
                      License Number
                    </label>
                    <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900 text-sm">{user.licenseNumber || 'Not specified'}</p>
                  </div>
                </div>
              </>
            )}

            {user.role === 'customer' && user.preferences && user.preferences.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Product Preferences
                </label>
                <div className="flex flex-wrap gap-2">
                  {user.preferences.map((pref) => (
                    <span
                      key={pref}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl text-sm font-medium shadow-lg shadow-blue-500/20"
                    >
                      {pref.charAt(0).toUpperCase() + pref.slice(1)}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {editing && (
            <div className="flex gap-4 mt-8 pt-6 border-t border-slate-200">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {saving ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    Save Changes
                  </>
                )}
              </button>
              <button
                onClick={() => setEditing(false)}
                disabled={saving}
                className="px-6 py-3 bg-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
            </div>
          )}

          {/* Success Message */}
          {saved && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <p className="text-sm text-green-700 font-medium">Profile updated successfully!</p>
            </div>
          )}

          {/* Account Info */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <p className="text-sm text-slate-500">
              Member since {new Date(user.registrationDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
