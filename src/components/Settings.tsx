import { Bell, BellOff, Flame, CheckCircle2 } from 'lucide-react';
import { AppSettings } from '../types';

interface Props {
  settings: AppSettings;
  onUpdateSettings: (s: AppSettings) => void;
}

export default function Settings({ settings, onUpdateSettings }: Props) {
  async function toggleNotifications() {
    if (!settings.notificationsEnabled) {
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          onUpdateSettings({ ...settings, notificationsEnabled: true });
          new Notification('Angel Azul 提醒已開啟', {
            body: '生理期來臨前 ' + settings.reminderDaysBefore + ' 天，你會收到通知。',
            icon: '/icon.svg',
          });
        }
      }
    } else {
      onUpdateSettings({ ...settings, notificationsEnabled: false });
    }
  }

  function setReminderDays(days: number) {
    onUpdateSettings({ ...settings, reminderDaysBefore: days });
  }

  function toggleStress() {
    onUpdateSettings({ ...settings, myStressHigh: !settings.myStressHigh });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col pb-24">
      <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-100 z-10">
        <div className="px-4 py-4 max-w-lg mx-auto">
          <h1 className="text-lg font-bold text-gray-800">設定</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-5 max-w-lg mx-auto w-full space-y-4">
        <section className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
          <h2 className="font-semibold text-gray-700">🔔 提醒設定</h2>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">開啟生理期提醒</p>
              <p className="text-xs text-gray-400 mt-0.5">生理期來臨前發送通知</p>
            </div>
            <button
              onClick={toggleNotifications}
              className={`w-12 h-7 rounded-full relative transition-colors ${
                settings.notificationsEnabled ? 'bg-blue-500' : 'bg-gray-200'
              }`}
            >
              <span className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                settings.notificationsEnabled ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>

          {settings.notificationsEnabled && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">提前幾天提醒</p>
              <div className="flex gap-2">
                {[1, 2, 3].map(d => (
                  <button
                    key={d}
                    onClick={() => setReminderDays(d)}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      settings.reminderDaysBefore === d
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {d} 天前
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-start gap-3 p-3 rounded-xl bg-blue-50">
            {settings.notificationsEnabled
              ? <Bell size={18} className="text-blue-500 mt-0.5 shrink-0" />
              : <BellOff size={18} className="text-gray-400 mt-0.5 shrink-0" />
            }
            <p className="text-xs text-gray-500 leading-relaxed">
              {settings.notificationsEnabled
                ? `已開啟提醒：生理期前 ${settings.reminderDaysBefore} 天及生理期首日會收到通知提醒。`
                : '開啟通知後，系統會在生理期來臨前提前提醒你準備。'}
            </p>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-sm p-5 space-y-3">
          <h2 className="font-semibold text-gray-700">🧠 我的今日狀態</h2>
          <p className="text-xs text-gray-400">當你標記壓力較大，且對方處於敏感期時，系統會提示高風險衝突日。</p>

          <button
            onClick={toggleStress}
            className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
              settings.myStressHigh
                ? 'border-orange-300 bg-orange-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <Flame size={20} className={settings.myStressHigh ? 'text-orange-500' : 'text-gray-400'} />
              <div className="text-left">
                <p className={`text-sm font-semibold ${settings.myStressHigh ? 'text-orange-700' : 'text-gray-700'}`}>
                  今天壓力較大 / 疲倦
                </p>
                <p className="text-xs text-gray-400 mt-0.5">點擊標記今日狀態</p>
              </div>
            </div>
            {settings.myStressHigh && <CheckCircle2 size={20} className="text-orange-500 shrink-0" />}
          </button>
        </section>

        <section className="bg-white rounded-2xl shadow-sm p-5">
          <h2 className="font-semibold text-gray-700 mb-3">💙 關於 Angel Azul</h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            Angel Azul（天使藍）是一款為關心伴侶的你設計的週期追蹤助手。<br /><br />
            所有資料僅儲存於您的裝置本地端，不會上傳至任何伺服器。
          </p>
          <p className="text-xs text-gray-400 mt-3">版本 0.1.0</p>
        </section>
      </div>
    </div>
  );
}
