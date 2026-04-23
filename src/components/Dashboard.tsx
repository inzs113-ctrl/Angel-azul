import { useState } from 'react';
import { format } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import { CheckCircle2, AlertTriangle, Tag } from 'lucide-react';
import { Profile, SymptomTag, CycleRecord } from '../types';
import { getCycleInfo, getPregnancyInfo } from '../utils/cycleCalculator';
import { phaseContent, pregnancyContent, symptomTagLabels } from '../utils/phaseContent';
import CycleRing from './CycleRing';

interface Props {
  profile: Profile;
  myStressHigh: boolean;
  onUpdateProfile: (p: Profile) => void;
  onGoToProfiles: () => void;
}

const SYMPTOM_TAGS: SymptomTag[] = ['cramps', 'mood_low', 'bloating', 'headache', 'fatigue', 'irritable', 'tender', 'spotting'];

export default function Dashboard({ profile, myStressHigh, onUpdateProfile, onGoToProfiles }: Props) {
  const [showSymptomPanel, setShowSymptomPanel] = useState(false);
  const [selectedTags, setSelectedTags] = useState<Set<SymptomTag>>(new Set());
  const [savedMessage, setSavedMessage] = useState('');

  const cycleInfo = getCycleInfo(profile);
  const pregnancyInfo = getPregnancyInfo(profile);

  const activePhase = cycleInfo?.isPMS ? 'pms' : cycleInfo?.phase;
  const content = activePhase ? phaseContent[activePhase] : null;
  const pregContent = pregnancyInfo ? pregnancyContent[pregnancyInfo.trimester] : null;
  const displayContent = content || pregContent;

  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const todayRecords = profile.records.filter(r => r.date === todayStr);
  const hasPeriodStartToday = todayRecords.some(r => r.type === 'period_start');
  const hasPeriodEndToday = todayRecords.some(r => r.type === 'period_end');

  const isConflictDay = myStressHigh && (cycleInfo?.isPMS || activePhase === 'menstrual');

  function addRecord(type: CycleRecord['type'], tags?: SymptomTag[]) {
    const record: CycleRecord = {
      id: crypto.randomUUID(),
      type,
      date: todayStr,
      ...(tags && tags.length > 0 ? { tags } : {}),
    };

    let updated = { ...profile, records: [...profile.records, record] };

    if (type === 'period_start') {
      updated = { ...updated, lastPeriodStart: todayStr };
    }
    onUpdateProfile(updated);
  }

  function handlePeriodStart() {
    addRecord('period_start');
    setSavedMessage('已記錄生理期開始，週期已更新 ✓');
    setTimeout(() => setSavedMessage(''), 3000);
  }

  function handlePeriodEnd() {
    addRecord('period_end');
    setSavedMessage('已記錄生理期結束 ✓');
    setTimeout(() => setSavedMessage(''), 3000);
  }

  function handleSaveSymptoms() {
    if (selectedTags.size === 0) return;
    addRecord('symptom', Array.from(selectedTags));
    setSavedMessage('症狀已記錄 ✓');
    setSelectedTags(new Set());
    setShowSymptomPanel(false);
    setTimeout(() => setSavedMessage(''), 3000);
  }

  function toggleTag(tag: SymptomTag) {
    setSelectedTags(prev => {
      const next = new Set(prev);
      if (next.has(tag)) next.delete(tag); else next.add(tag);
      return next;
    });
  }

  if (!cycleInfo && !pregnancyInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col items-center justify-center px-6 pb-24">
        <p className="text-gray-500 text-center mb-4">尚未設定完整資料</p>
        <button onClick={onGoToProfiles} className="text-blue-600 font-semibold underline">
          前往完善檔案
        </button>
      </div>
    );
  }

  const bgGradient = displayContent?.bgGradient ?? 'from-blue-50 to-indigo-50';
  const ringColor = displayContent?.ringColor ?? '#3b82f6';

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bgGradient} flex flex-col pb-24`}>
      <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-100 z-10">
        <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
          <div>
            <p className="text-xs text-gray-400">{format(new Date(), 'M月d日 EEEE', { locale: zhTW })}</p>
            <h1 className="text-base font-bold text-gray-800">{profile.name} 的狀態</h1>
          </div>
          <button
            onClick={onGoToProfiles}
            className="text-xs text-blue-600 font-medium bg-blue-50 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors"
          >
            切換檔案
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-5 max-w-lg mx-auto w-full space-y-4">
        {isConflictDay && (
          <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl px-4 py-3 flex items-start gap-3">
            <AlertTriangle size={20} className="text-orange-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-red-700">⚡ 高風險衝突日提示</p>
              <p className="text-xs text-red-500 mt-0.5">你今天壓力較大，而她正處於敏感期。建議今天避免嚴肅討論，給彼此多一點空間。</p>
            </div>
          </div>
        )}

        {savedMessage && (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3 flex items-center gap-2">
            <CheckCircle2 size={16} className="shrink-0" />
            <span>{savedMessage}</span>
          </div>
        )}

        <div className="bg-white rounded-3xl shadow-sm p-6 flex flex-col items-center">
          {cycleInfo && (
            <CycleRing
              dayOfCycle={cycleInfo.dayOfCycle}
              cycleLength={cycleInfo.cycleLength}
              ringColor={ringColor}
              centerLabel={
                cycleInfo.daysUntilNextPeriod === 0
                  ? '生理期今天'
                  : cycleInfo.daysUntilNextPeriod <= 3
                  ? `還有 ${cycleInfo.daysUntilNextPeriod} 天`
                  : `第 ${cycleInfo.dayOfCycle} 天`
              }
              centerSub={
                cycleInfo.daysUntilNextPeriod <= 3 && cycleInfo.daysUntilNextPeriod > 0
                  ? '生理期即將來臨'
                  : `週期共 ${cycleInfo.cycleLength} 天`
              }
              emoji={displayContent?.emoji ?? '💙'}
            />
          )}
          {pregnancyInfo && !cycleInfo && (
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-sky-100 to-blue-100 flex flex-col items-center justify-center border-8 border-sky-200">
              <span className="text-4xl mb-1">{displayContent?.emoji}</span>
              <span className="text-2xl font-bold text-gray-800">第 {pregnancyInfo.week} 週</span>
              <span className="text-xs text-gray-500">孕期第 {pregnancyInfo.dayInWeek + 1} 天</span>
            </div>
          )}

          <div className="mt-4 text-center">
            <h2 className={`text-xl font-bold ${displayContent?.color ?? 'text-gray-800'}`}>
              {displayContent?.title}
            </h2>
            <p className="text-sm text-gray-500 mt-1">{displayContent?.subtitle}</p>
          </div>

          {cycleInfo && (
            <div className="mt-4 flex gap-4 text-center">
              <div className="flex-1 bg-gray-50 rounded-xl py-2.5 px-3">
                <p className="text-xs text-gray-400">下次生理期</p>
                <p className="text-base font-bold text-gray-700 mt-0.5">
                  {cycleInfo.daysUntilNextPeriod === 0 ? '今天' : `${cycleInfo.daysUntilNextPeriod} 天後`}
                </p>
              </div>
              {cycleInfo.daysUntilOvulation !== null && cycleInfo.daysUntilOvulation >= 0 && (
                <div className="flex-1 bg-gray-50 rounded-xl py-2.5 px-3">
                  <p className="text-xs text-gray-400">排卵期</p>
                  <p className="text-base font-bold text-gray-700 mt-0.5">
                    {cycleInfo.daysUntilOvulation === 0 ? '今天' : `${cycleInfo.daysUntilOvulation} 天後`}
                  </p>
                </div>
              )}
              {pregnancyInfo && (
                <div className="flex-1 bg-gray-50 rounded-xl py-2.5 px-3">
                  <p className="text-xs text-gray-400">距預產期</p>
                  <p className="text-base font-bold text-gray-700 mt-0.5">{pregnancyInfo.daysUntilDueDate} 天</p>
                </div>
              )}
            </div>
          )}
        </div>

        {displayContent && (
          <div className={`bg-white rounded-2xl shadow-sm p-5`}>
            <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span>🫀</span> 今日身心狀態
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">身體</p>
                <ul className="space-y-1">
                  {displayContent.physicalState.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-0.5 shrink-0 w-1.5 h-1.5 rounded-full bg-gray-300 inline-block" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">情緒</p>
                <ul className="space-y-1">
                  {displayContent.emotionalState.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-0.5 shrink-0 w-1.5 h-1.5 rounded-full bg-gray-300 inline-block" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {displayContent && (
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span>💡</span> 今日行動指南
            </h3>
            <ul className="space-y-2.5">
              {displayContent.recommendations.map((r, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white mt-0.5`}
                    style={{ backgroundColor: ringColor }}>
                    {i + 1}
                  </span>
                  <span className="text-sm text-gray-700 leading-relaxed">{r}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {profile.mode === 'period' && (
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span>📝</span> 快速紀錄
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <button
                onClick={handlePeriodStart}
                disabled={hasPeriodStartToday}
                className={`flex flex-col items-center gap-1.5 py-4 rounded-xl font-medium text-sm transition-all ${
                  hasPeriodStartToday
                    ? 'bg-rose-100 text-rose-400 cursor-default'
                    : 'bg-rose-50 text-rose-600 hover:bg-rose-100 active:scale-95'
                }`}
              >
                <span className="text-2xl">🔴</span>
                <span>{hasPeriodStartToday ? '已記錄開始' : '生理期開始'}</span>
              </button>
              <button
                onClick={handlePeriodEnd}
                disabled={hasPeriodEndToday}
                className={`flex flex-col items-center gap-1.5 py-4 rounded-xl font-medium text-sm transition-all ${
                  hasPeriodEndToday
                    ? 'bg-green-100 text-green-400 cursor-default'
                    : 'bg-green-50 text-green-600 hover:bg-green-100 active:scale-95'
                }`}
              >
                <span className="text-2xl">✅</span>
                <span>{hasPeriodEndToday ? '已記錄結束' : '生理期結束'}</span>
              </button>
            </div>
            <button
              onClick={() => setShowSymptomPanel(!showSymptomPanel)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-50 text-gray-600 text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              <Tag size={15} />
              <span>記錄症狀標籤</span>
            </button>

            {showSymptomPanel && (
              <div className="mt-3 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {SYMPTOM_TAGS.map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        selectedTags.has(tag)
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {symptomTagLabels[tag]}
                    </button>
                  ))}
                </div>
                {selectedTags.size > 0 && (
                  <button
                    onClick={handleSaveSymptoms}
                    className="w-full py-2.5 rounded-xl bg-blue-500 text-white text-sm font-semibold hover:bg-blue-600 active:scale-95 transition-all"
                  >
                    儲存選擇的標籤
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
