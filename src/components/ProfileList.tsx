import { Plus, Pencil, Trash2, CheckCircle2 } from 'lucide-react';
import { Profile } from '../types';
import { getCycleInfo, getPregnancyInfo } from '../utils/cycleCalculator';

interface Props {
  profiles: Profile[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onEdit: (profile: Profile) => void;
  onDelete: (id: string) => void;
}

function profileSummary(p: Profile): string {
  if (p.mode === 'period') {
    const info = getCycleInfo(p);
    if (!info) return '尚未設定';
    if (info.isPMS) return `PMS 倒數 ${info.daysUntilNextPeriod} 天`;
    const labels: Record<string, string> = {
      menstrual: '月經期',
      follicular: '濾泡期',
      ovulation: '排卵期',
      luteal: '黃體期',
    };
    return `${labels[info.phase]} · 第 ${info.dayOfCycle} 天`;
  }
  const info = getPregnancyInfo(p);
  if (!info) return '尚未設定';
  return `孕期第 ${info.week} 週`;
}

export default function ProfileList({ profiles, selectedId, onSelect, onAdd, onEdit, onDelete }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col pb-24">
      <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-100 z-10">
        <div className="px-4 py-4 max-w-lg mx-auto">
          <h1 className="text-lg font-bold text-gray-800">關心的人</h1>
          <p className="text-xs text-gray-400 mt-0.5">最多可建立 3 個檔案</p>
        </div>
      </div>

      <div className="flex-1 px-4 py-5 max-w-lg mx-auto w-full space-y-3">
        {profiles.map(p => (
          <div
            key={p.id}
            onClick={() => onSelect(p.id)}
            className={`bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3 cursor-pointer transition-all active:scale-[0.99] ${
              selectedId === p.id ? 'ring-2 ring-blue-400' : 'hover:shadow-md'
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-xl text-white font-bold shrink-0 shadow">
              {p.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-gray-800 truncate">{p.name}</span>
                {selectedId === p.id && (
                  <CheckCircle2 size={15} className="text-blue-500 shrink-0" />
                )}
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                {p.mode === 'period' ? '🌸 生理期模式' : '🤰 孕期模式'} · {profileSummary(p)}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={e => { e.stopPropagation(); onEdit(p); }}
                className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
              >
                <Pencil size={16} />
              </button>
              <button
                onClick={e => { e.stopPropagation(); onDelete(p.id); }}
                className="p-2 rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        {profiles.length < 3 && (
          <button
            onClick={onAdd}
            className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-blue-200 rounded-2xl py-5 text-blue-400 font-medium hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
          >
            <Plus size={20} />
            <span>新增關心的人</span>
          </button>
        )}

        {profiles.length === 0 && (
          <p className="text-center text-gray-400 text-sm py-8">還沒有任何檔案，點擊上方新增吧！</p>
        )}
      </div>
    </div>
  );
}
