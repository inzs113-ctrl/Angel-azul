import { Heart, ChevronRight } from 'lucide-react';

interface Props {
  onAddProfile: () => void;
}

export default function Onboarding({ onAddProfile }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex flex-col items-center justify-center px-6 py-12">
      <div className="text-center max-w-sm">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-xl">
              <Heart size={52} className="text-white" fill="white" />
            </div>
            <div className="absolute -bottom-1 -right-1 text-3xl">💙</div>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-2 tracking-tight">Angel Azul</h1>
        <p className="text-base text-gray-500 mb-2">天使藍</p>
        <p className="text-sm text-gray-500 mb-10 leading-relaxed">
          用心陪伴身邊重要的人<br />了解她的身心狀態，成為她最好的支持
        </p>

        <button
          onClick={onAddProfile}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg shadow-blue-200 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <span>新增第一個關心的人</span>
          <ChevronRight size={20} />
        </button>

        <p className="mt-8 text-xs text-gray-400 leading-relaxed">
          所有資料僅儲存在您的裝置本地端<br />不會上傳至任何伺服器
        </p>
      </div>
    </div>
  );
}
