import { useState, useRef, useEffect } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import ConfirmDialog from '../components/ConfirmDialog';
import {
  fetchSchoolSettings,
  saveSchoolSettings,
  resetSampleDataDb,
  defaultSchoolSettings,
  type SettingsData,
} from '../lib/contentDb';
import { updatePassword, getCurrentUserEmail } from '../lib/auth';
import { fileToDataUrl } from '../lib/image';
import { Save, Upload, Camera, Trash2, KeyRound, ShieldCheck } from 'lucide-react';

const MAX_PHOTO_BYTES = 2 * 1024 * 1024;

export default function Settings() {
  const [baseline, setBaseline] = useState<SettingsData>(() => ({ ...defaultSchoolSettings }));
  const [settings, setSettings] = useState<SettingsData>(() => ({ ...defaultSchoolSettings }));
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [showResetData, setShowResetData] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordNotice, setPasswordNotice] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const email = getCurrentUserEmail();

  useEffect(() => {
    let mounted = true;
    fetchSchoolSettings()
      .then((loaded) => {
        if (mounted) {
          setSettings(loaded);
          setBaseline(loaded);
        }
      })
      .catch((err) => {
        if (mounted) setError(err instanceof Error ? err.message : 'Unable to load settings.');
      });
    return () => {
      mounted = false;
    };
  }, []);

  const dirty = JSON.stringify(settings) !== JSON.stringify(baseline);

  const handleSave = async () => {
    setError('');
    if (!settings.schoolName.trim()) {
      setError('School name is required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.contactEmail.trim())) {
      setError('Please enter a valid contact email address.');
      return;
    }
    if (!settings.adminFirstName.trim() || !settings.adminLastName.trim()) {
      setError('Administrator first and last name are required.');
      return;
    }

    try {
      const next = await saveSchoolSettings({
        ...settings,
        schoolName: settings.schoolName.trim(),
        schoolAddress: settings.schoolAddress.trim(),
        contactEmail: settings.contactEmail.trim(),
        contactPhone: settings.contactPhone.trim(),
        adminFirstName: settings.adminFirstName.trim(),
        adminLastName: settings.adminLastName.trim(),
        adminDesignation: settings.adminDesignation.trim(),
      });
      setSettings(next);
      setBaseline(next);
      setNotice('Settings saved successfully!');
      window.setTimeout(() => setNotice(''), 3500);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Unable to save settings.');
    }
  };

  const handleCancel = () => {
    setSettings(baseline);
    setError('');
    setNotice('Unsaved changes were discarded.');
    window.setTimeout(() => setNotice(''), 3000);
  };

  const updateSetting = <K extends keyof SettingsData>(key: K, value: SettingsData[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setError('');
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file for the school logo.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setError('The selected image is larger than 2MB. Please choose a smaller file.');
      return;
    }

    fileToDataUrl(file, { maxWidth: 400, maxHeight: 400, quality: 0.85 })
      .then((dataUrl) => {
        updateSetting('profilePhoto', dataUrl);
        setError('');
      })
      .catch(() => setError('The image could not be read. Please try another file.'));
  };

  const handleChangePassword = async (event: React.FormEvent) => {
    event.preventDefault();
    setPasswordError('');
    setPasswordNotice('');

    if (newPassword !== confirmPassword) {
      setPasswordError('The new passwords do not match.');
      return;
    }
    const message = await updatePassword(currentPassword, newPassword);
    if (message) {
      setPasswordError(message);
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordNotice('Password updated successfully. Use the new password next time you sign in.');
    window.setTimeout(() => setPasswordNotice(''), 5000);
  };

  const handleResetData = async () => {
    try {
      await resetSampleDataDb();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reset sample data.');
      return;
    }
    window.location.reload();
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Dashboard', path: '/' }, { label: 'Settings' }]} />

      <div className="mb-6">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Manage your account and application preferences</p>
      </div>

      {notice && (
        <div className="alert alert-success mb-6 items-center">
          <span className="text-success text-lg">✓</span>
          <p className="text-sm text-success font-medium">{notice}</p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger mb-6">
          <p className="text-sm text-danger font-medium">{error}</p>
        </div>
      )}

      <div className="card">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-black dark:text-white mb-6">General Settings</h3>
          <div className="space-y-6">
            {/* Profile Photo */}
            <div>
              <label className="field-label-lg">School Logo / Profile Photo</label>
              <div className="flex items-center gap-4">
                <div className="relative">
                  {settings.profilePhoto ? (
                    <img
                      src={settings.profilePhoto}
                      alt="Profile"
                      className="h-20 w-20 rounded-xl object-cover border-2 border-border dark:border-graydark"
                    />
                  ) : (
                    <div className="h-20 w-20 rounded-xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center text-white">
                      <Camera size={32} strokeWidth={1.75} />
                    </div>
                  )}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-brand hover:bg-brand-dark text-white flex items-center justify-center shadow-md transition-colors"
                    title="Upload photo"
                  >
                    <Upload size={14} strokeWidth={1.75} />
                  </button>
                </div>
                <div className="flex-1">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="text-sm text-primary hover:underline font-medium"
                  >
                    {settings.profilePhoto ? 'Change Photo' : 'Upload Photo'}
                  </button>
                  <p className="text-xs text-body mt-1">JPG, PNG or GIF. Max size 2MB.</p>
                  {settings.profilePhoto && (
                    <button
                      onClick={() => updateSetting('profilePhoto', '')}
                      className="text-xs text-danger hover:underline mt-1"
                    >
                      Remove Photo
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Admin Profile */}
            <div className="pt-6 border-t border-border dark:border-graydark">
              <h4 className="text-md font-semibold text-black dark:text-white mb-4">Administrator Profile</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="field-label-lg">First Name</label>
                  <input
                    type="text"
                    value={settings.adminFirstName}
                    onChange={(e) => updateSetting('adminFirstName', e.target.value)}
                    className="w-full text-sm"
                  />
                </div>
                <div>
                  <label className="field-label-lg">Last Name</label>
                  <input
                    type="text"
                    value={settings.adminLastName}
                    onChange={(e) => updateSetting('adminLastName', e.target.value)}
                    className="w-full text-sm"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="field-label-lg">Designation</label>
                <input
                  type="text"
                  value={settings.adminDesignation}
                  onChange={(e) => updateSetting('adminDesignation', e.target.value)}
                  className="w-full text-sm"
                />
              </div>
            </div>

            {/* School Info */}
            <div className="pt-6 border-t border-border dark:border-graydark">
              <h4 className="text-md font-semibold text-black dark:text-white mb-4">School Information</h4>
              <div className="space-y-4">
                <div>
                  <label className="field-label-lg">School Name</label>
                  <input
                    type="text"
                    value={settings.schoolName}
                    onChange={(e) => updateSetting('schoolName', e.target.value)}
                    className="w-full text-sm"
                  />
                </div>
                <div>
                  <label className="field-label-lg">School Address</label>
                  <input
                    type="text"
                    value={settings.schoolAddress}
                    onChange={(e) => updateSetting('schoolAddress', e.target.value)}
                    className="w-full text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="field-label-lg">Contact Email</label>
                    <input
                      type="email"
                      value={settings.contactEmail}
                      onChange={(e) => updateSetting('contactEmail', e.target.value)}
                      className="w-full text-sm"
                    />
                  </div>
                  <div>
                    <label className="field-label-lg">Contact Phone</label>
                    <input
                      type="tel"
                      value={settings.contactPhone}
                      onChange={(e) => updateSetting('contactPhone', e.target.value)}
                      className="w-full text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="field-label-lg">Academic Year</label>
                  <select
                    value={settings.academicYear}
                    onChange={(e) => updateSetting('academicYear', e.target.value)}
                    className="w-full text-sm"
                  >
                    <option value="2024-2025">2024-2025</option>
                    <option value="2023-2024">2023-2024</option>
                    <option value="2025-2026">2025-2026</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="card-footer justify-end">
          <span className="mr-auto text-xs text-body">
            {dirty ? 'You have unsaved changes.' : 'All changes are saved.'}
          </span>
          <button
            onClick={handleCancel}
            disabled={!dirty}
            className="btn btn-ghost disabled:cursor-not-allowed disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!dirty}
            className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Save size={16} strokeWidth={1.75} />
            Save Changes
          </button>
        </div>
      </div>

      {/* Account & Security */}
      <div className="mt-6 card">
        <div className="flex items-center gap-2 px-6 pt-6">
          <ShieldCheck size={18} strokeWidth={1.75} className="text-primary" />
          <h3 className="text-lg font-semibold text-black dark:text-white">Account & Security</h3>
        </div>
        <div className="p-6">
          <p className="mb-4 text-sm text-body">
            Signed in as <span className="font-medium text-black dark:text-white">{email}</span>
          </p>

          {passwordError && (
            <div className="alert alert-danger mb-4 text-sm text-danger">
              {passwordError}
            </div>
          )}
          {passwordNotice && (
            <div className="alert alert-success mb-4">
              {passwordNotice}
            </div>
          )}

          <form onSubmit={handleChangePassword} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="field-label-lg">Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full text-sm"
                  required
                />
              </div>
              <div>
                <label className="field-label-lg">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  minLength={6}
                  className="w-full text-sm"
                  required
                />
              </div>
              <div>
                <label className="field-label-lg">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  minLength={6}
                  className="w-full text-sm"
                  required
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="btn btn-primary"
              >
                <KeyRound size={16} strokeWidth={1.75} />
                Update Password
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="card mt-6 border-danger/30">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-danger">Danger Zone</h3>
          <p className="mt-1 text-sm text-body">
            Reset the sample students, posts and events back to the original demo data. Your settings and password are kept.
          </p>
          <button
            onClick={() => setShowResetData(true)}
            className="btn btn-danger mt-4"
          >
            <Trash2 size={16} strokeWidth={1.75} />
            Reset Sample Data
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={showResetData}
        title="Reset sample data?"
        message="All students, posts and calendar events will be restored to their original demo values. This cannot be undone."
        confirmLabel="RESET DATA"
        onConfirm={handleResetData}
        onCancel={() => setShowResetData(false)}
      />
    </div>
  );
}
