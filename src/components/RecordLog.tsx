import { Trash2 } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import { Profile, CycleRecord } from '../types';
import { symptomTagLabels } from '../utils/phaseContent';

interface Props {
  profile: Profile | null;
  onUpdateProfile: (p: Profile) => void;
}

const recordTypeLabel: Record<CycleRecord['type'], { label: string; emoji: string; color: string }> = {
  period_start: { label: '生理期開始', emoji: '🔴', color: 'text-rose-600' },
  period_end: { label: '生理期結束', emoji: '✅', color: 'text-green-600' },
  symptom: { label: '症狀記錄', emoji: '📋', color: 'text-blue-600' },
};

export default function RecordLog({ profile, onUpdateProfile }: Props) {
  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center pb-24">
        <p className="text-gray-400">請先選擇一個檔案</p>
      </div>
    );
  }

  const sorted = [...profile.records].sort((a, b) => b.date.localeCompare(a.date));

  function deleteRecord(id: string) {
    onUpdateProfile({ ...profile!, records: profile!.records.filter(r => r.id !== id) });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col pb-24">
      <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-100 z-10">
        <div className="px-4 py-4 max-w-lg mx-auto">
          <h1 className="text-lg font-bold text-gray-800">紀錄</h1>
          <p className="text-xs text-gray-400 mt-0.5">{profile.name} 的週期紀錄</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-5 max-w-lg mx-auto w-full">
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <span className="text-5xl mb-4">📋</span>
            <p className="text-sm">還沒有任何紀錄</p>
            <p className="text-xs mt-1">在首頁點擊快速紀錄按鈕即可新增</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {sorted.map(record => {
              const meta = recordTypeLabel[record.type];
              let dateLabel = '';
              try {
                dateLabel = format(parseISO(record.date), 'M月d日 EEEE', { locale: zhTW });
              } catch {
                dateLabel = record.date;
              }
              return (
                <div key={record.id} className="bg-white rounded-2xl shadow-sm p-4 flex items-start gap-3">
                  <span className="text-2xl shrink-0 mt-0.5">{meta.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold ${meta.color}`}>{meta.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{dateLabel}</p>
                    {record.tags && record.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {record.tags.map(tag => (
                          <span key={tag} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
                            {symptomTagLabels[tag] ?? tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => deleteRecord(record.id)}
                    className="p-1.5 rounded-lg text-gray-300 hover:text-red-400 hover:bg-red-50 transition-colors shrink-0"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
