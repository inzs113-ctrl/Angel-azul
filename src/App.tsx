import { useState, useEffect } from 'react';
import { Profile, AppSettings, Page } from './types';
import { getProfiles, saveProfiles, getSettings, saveSettings } from './utils/storage';
import { getCycleInfo } from './utils/cycleCalculator';
import BottomNav from './components/BottomNav';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import ProfileList from './components/ProfileList';
import ProfileForm from './components/ProfileForm';
import RecordLog from './components/RecordLog';
import Settings from './components/Settings';

export default function App() {
  const [profiles, setProfiles] = useState<Profile[]>(() => getProfiles());
  const [appSettings, setAppSettings] = useState<AppSettings>(() => getSettings());
  const [page, setPage] = useState<Page>('dashboard');
  const [editingProfile, setEditingProfile] = useState<Profile | undefined>(undefined);
  const [notification, setNotification] = useState<string | null>(null);

  const selectedProfile = profiles.find(p => p.id === appSettings.selectedProfileId) ?? profiles[0] ?? null;

  useEffect(() => { saveProfiles(profiles); }, [profiles]);
  useEffect(() => { saveSettings(appSettings); }, [appSettings]);

  useEffect(() => {
    if (!selectedProfile || selectedProfile.mode !== 'period') return;
    const info = getCycleInfo(selectedProfile);
    if (!info) return;
    const days = info.daysUntilNextPeriod;
    if (days === 0) {
      setNotification(`💙 ${selectedProfile.name} 的生理期今天來臨，記得多關心她！`);
    } else if (days <= appSettings.reminderDaysBefore && appSettings.notificationsEnabled) {
      setNotification(`⏰ ${selectedProfile.name} 的生理期還有 ${days} 天，提前準備一下吧！`);
    }
  }, [selectedProfile, appSettings.reminderDaysBefore, appSettings.notificationsEnabled]);

  function handleSaveProfile(profile: Profile) {
    setProfiles(prev => {
      const exists = prev.find(p => p.id === profile.id);
      if (exists) return prev.map(p => p.id === profile.id ? profile : p);
      return [...prev, profile];
    });
    if (!appSettings.selectedProfileId) {
      setAppSettings(s => ({ ...s, selectedProfileId: profile.id }));
    }
    setEditingProfile(undefined);
    setPage('dashboard');
  }

  function handleDeleteProfile(id: string) {
    if (!window.confirm('確定要刪除這個檔案嗎？所有紀錄將一併刪除。')) return;
    setProfiles(prev => prev.filter(p => p.id !== id));
    if (appSettings.selectedProfileId === id) {
      const remaining = profiles.filter(p => p.id !== id);
      setAppSettings(s => ({ ...s, selectedProfileId: remaining[0]?.id ?? null }));
    }
  }

  function handleSelectProfile(id: string) {
    setAppSettings(s => ({ ...s, selectedProfileId: id }));
    setPage('dashboard');
  }

  function handleUpdateProfile(updated: Profile) {
    setProfiles(prev => prev.map(p => p.id === updated.id ? updated : p));
  }

  function handleUpdateSettings(s: AppSettings) {
    setAppSettings(s);
  }

  function openAddProfile() {
    setEditingProfile(undefined);
    setPage('profile-form');
  }

  function openEditProfile(p: Profile) {
    setEditingProfile(p);
    setPage('profile-form');
  }

  if (profiles.length === 0 && page !== 'profile-form') {
    return <Onboarding onAddProfile={openAddProfile} />;
  }

  if (page === 'profile-form') {
    return (
      <ProfileForm
        existing={editingProfile}
        onSave={handleSaveProfile}
        onBack={() => setPage(profiles.length === 0 ? 'dashboard' : 'profiles')}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-gray-50">
      {notification && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-blue-600 text-white text-sm px-4 py-3 flex items-center justify-between shadow-lg">
          <span>{notification}</span>
          <button onClick={() => setNotification(null)} className="ml-3 shrink-0 opacity-75 hover:opacity-100 text-lg leading-none">×</button>
        </div>
      )}

      {page === 'dashboard' && selectedProfile && (
        <Dashboard
          profile={selectedProfile}
          myStressHigh={appSettings.myStressHigh}
          onUpdateProfile={handleUpdateProfile}
          onGoToProfiles={() => setPage('profiles')}
        />
      )}

      {page === 'profiles' && (
        <ProfileList
          profiles={profiles}
          selectedId={appSettings.selectedProfileId}
          onSelect={handleSelectProfile}
          onAdd={openAddProfile}
          onEdit={openEditProfile}
          onDelete={handleDeleteProfile}
        />
      )}

      {page === 'records' && (
        <RecordLog
          profile={selectedProfile}
          onUpdateProfile={handleUpdateProfile}
        />
      )}

      {page === 'settings' && (
        <Settings
          settings={appSettings}
          onUpdateSettings={handleUpdateSettings}
        />
      )}

      <BottomNav current={page} onChange={setPage} />
    </div>
  );
}
