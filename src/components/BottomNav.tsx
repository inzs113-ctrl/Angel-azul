import { Home, Users, ClipboardList, Settings } from 'lucide-react';
import { Page } from '../types';

interface Props {
  current: Page;
  onChange: (page: Page) => void;
}

const tabs: { id: Page; label: string; icon: typeof Home }[] = [
  { id: 'dashboard', label: '首頁', icon: Home },
  { id: 'profiles', label: '檔案', icon: Users },
  { id: 'records', label: '紀錄', icon: ClipboardList },
  { id: 'settings', label: '設定', icon: Settings },
];

export default function BottomNav({ current, onChange }: Props) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 safe-bottom z-50">
      <div className="flex max-w-lg mx-auto">
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = current === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 text-xs font-medium transition-colors ${
                active ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.2 : 1.8} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
