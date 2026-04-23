import { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { Profile, ProfileMode } from '../types';
import { format } from 'date-fns';

interface Props {
  existing?: Profile;
  onSave: (profile: Profile) => void;
  onBack: () => void;
}

function todayStr() {
  return format(new Date(), 'yyyy-MM-dd');
}

export default function ProfileForm({ existing, onSave, onBack }: Props) {
  const [name, setName] = useState(existing?.name ?? '');
  const [mode, setMode] = useState<ProfileMode>(existing?.mode ?? 'period');
  const [lastPeriodStart, setLastPeriodStart] = useState(existing?.lastPeriodStart?.slice(0, 10) ?? todayStr());
  const [avgCycleLength, setAvgCycleLength] = useState(existing?.avgCycleLength ?? 28);
  const [avgPeriodLength, setAvgPeriodLength] = useState(existing?.avgPeriodLength ?? 5);
  const [dueDate, setDueDate] = useState(existing?.dueDate?.slice(0, 10) ?? '');
  const [error, setError] = useState('');

  function handleSave() {
    if (!name.trim()) { setError('請輸入名稱'); return; }
    if (mode === 'period' && !lastPeriodStart) { setError('請輸入最後一次生理期開始日'); return; }
    if (mode === 'pregnancy' && !dueDate) { setError('請輸入預產期'); return; }
    setError('');

    const profile: Profile = {
      id: existing?.id ?? crypto.randomUUID(),
      name: name.trim(),
      mode,
      avgCycleLength,
      avgPeriodLength,
      records: existing?.records ?? [],
      createdAt: existing?.createdAt ?? new Date().toISOString(),
      ...(mode === 'period' ? { lastPeriodStart } : {}),
      ...(mode === 'pregnancy' ? { dueDate } : {}),
    };
    onSave(profile);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col">
      <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-100 z-10">
        <div className="flex items-center gap-3 px-4 py-4 max-w-lg mx-auto">
          <button onClick={onBack} className="p-2 -ml-2 rounded-xl hover:bg-gray-100 transition-colors">
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <h1 className="text-lg font-bold text-gray-800">
            {existing ? '編輯檔案' : '新增關心的人'}
          </h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 max-w-lg mx-auto w-full space-y-5">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        <section className="bg-white rounded-2xl p-5 shadow-sm">
          <label className="block text-sm font-semibold text-gray-700 mb-2">名稱 *</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="例如：寶貝、老婆、姐姐"
            maxLength={20}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          />
        </section>

        <section className="bg-white rounded-2xl p-5 shadow-sm">
          <label className="block text-sm font-semibold text-gray-700 mb-3">模式</label>
          <div className="grid grid-cols-2 gap-3">
            {([['period', '生理期模式', '🌸'], ['pregnancy', '孕期模式', '🤰']] as const).map(([val, label, emoji]) => (
              <button
                key={val}
                onClick={() => setMode(val)}
                className={`flex flex-col items-center gap-1.5 py-4 rounded-xl border-2 font-medium text-sm transition-all ${
                  mode === val
                    ? 'border-blue-400 bg-blue-50 text-blue-700'
                    : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}
              >
                <span className="text-2xl">{emoji}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </section>

        {mode === 'period' && (
          <section className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                最後一次生理期開始日 *
              </label>
              <input
                type="date"
                value={lastPeriodStart}
                onChange={e => setLastPeriodStart(e.target.value)}
                max={todayStr()}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                平均週期天數
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={21}
                  max={45}
                  value={avgCycleLength}
                  onChange={e => setAvgCycleLength(Number(e.target.value))}
                  className="flex-1 accent-blue-500"
                />
                <span className="w-16 text-right font-semibold text-blue-600">{avgCycleLength} 天</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">通常為 21–35 天，預設 28 天</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                平均經期天數
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={2}
                  max={10}
                  value={avgPeriodLength}
                  onChange={e => setAvgPeriodLength(Number(e.target.value))}
                  className="flex-1 accent-blue-500"
                />
                <span className="w-16 text-right font-semibold text-blue-600">{avgPeriodLength} 天</span>
              </div>
            </div>
          </section>
        )}

        {mode === 'pregnancy' && (
          <section className="bg-white rounded-2xl p-5 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              預產期 *
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
            />
          </section>
        )}

        <button
          onClick={handleSave}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-4 rounded-2xl shadow-lg shadow-blue-200 hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all"
        >
          <Save size={18} />
          <span>儲存</span>
        </button>
      </div>
    </div>
  );
}
