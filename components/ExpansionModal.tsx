'use client';

import { useState } from 'react';
import ProgressBar from './ProgressBar';
import PlanCard from './PlanCard';
import CloseButton from './CloseButton';
import ExpandedPlanCard from './ExpandedPlanCard';

interface ExpansionModalProps {
  onClose?: () => void;
  onSelect?: (amount: number) => void;
}

const expansionPlans = [
  { amount: 3, unit: '万行', description: '扩容后共 5 万行', position: { left: 0, top: 0 } },
  { amount: 10, unit: '万行', description: '扩容后共 12 万行', position: { left: 205, top: 0 } },
  { amount: 20, unit: '万行', description: '扩容后共 22 万行', position: { left: 411, top: 0 } },
  { amount: 50, unit: '万行', description: '扩容后共 52 万行', position: { left: 0, top: 146 } },
  { amount: 100, unit: '万行', description: '新增 98 万行', position: { left: 205, top: 146 } },
  { amount: 0, unit: '', description: '最小单位 1 万行', isCustom: true, position: { left: 411, top: 146 } },
];

export default function ExpansionModal({ onClose, onSelect }: ExpansionModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  const handlePlanSelect = (index: number, amount: number) => {
    setSelectedPlan(index);
    onSelect?.(amount);
  };

  const handlePlanDeselect = () => {
    setSelectedPlan(null);
  };

  const handleConfirm = () => {
    if (selectedPlan !== null) {
      console.log('确认扩容:', expansionPlans[selectedPlan].amount, '万行');
      // 这里可以添加实际的扩容逻辑
      onClose?.();
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      if (selectedPlan !== null) {
        setSelectedPlan(null);
      } else {
        onClose?.();
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={handleBackdropClick}>
      <div className="bg-bg-body box-border flex flex-col items-center justify-start
                      p-10 rounded-xl shadow-dialog w-fit max-w-4xl relative" onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose} />

        <div className="flex flex-col gap-7 items-center justify-start w-full">
          {/* Header */}
          <div className="flex flex-col gap-1.5 items-center justify-center w-full">
            <div className="flex gap-1.5 items-center justify-start">
              <h2 className="font-pingfang text-title-2 font-medium text-text-title text-center">
                行数已经
                <span className="text-text-title">临近上限</span>
                ，请选择扩容行数
              </h2>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-text-caption ml-1">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1"/>
                <path d="M8 11.2V8.8M8 6.4h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

          {/* Progress Bar */}
          <ProgressBar
            current={1.82}
            total={2}
            percentage={92}
            selectedAmount={selectedPlan !== null ? expansionPlans[selectedPlan].amount : undefined}
          />

          {/* Plan Cards */}
          <div className="relative w-[600px] h-[276px] overflow-hidden">
            {expansionPlans.map((plan, index) => {
              const isSelected = selectedPlan === index;
              const isOtherSelected = selectedPlan !== null && selectedPlan !== index;

              // Calculate target position for expanded state - all cards move to center
              const targetLeft = (600 - 229) / 2; // Center horizontally in 600px container
              const targetTop = (276 - 240) / 2;  // Center vertically in 276px container

              return (
                <div
                  key={index}
                  className={`absolute transition-all duration-500 ease-out cursor-pointer ${
                    isOtherSelected ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                  style={{
                    left: isSelected ? targetLeft : plan.position.left,
                    top: isSelected ? targetTop : plan.position.top,
                    zIndex: isSelected ? 10 : 1,
                  }}
                  onClick={() => !isSelected && handlePlanSelect(index, plan.amount)}
                >
                  <div className={`transition-all duration-500 ease-out box-border flex flex-col items-center justify-center rounded-xl relative ${
                    isSelected
                      ? 'w-[229px] h-[240px] p-6 bg-primary-50 border border-primary-fill-default shadow-lg'
                      : 'w-[189px] h-[130px] px-6 py-4 bg-bg-body-overlay hover:opacity-80'
                  }`}>
                    {isSelected && (
                      <button
                        onClick={handlePlanDeselect}
                        className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center
                                   text-text-caption hover:text-text-title transition-colors z-10"
                        aria-label="取消选择"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M2.00008 6.66667C1.63189 6.66667 1.33342 6.36819 1.33342 6.00001C1.33342 5.63182 1.63189 5.33334 2.00008 5.33334L4.39061 5.33334L0.86201 1.80474C0.601661 1.54439 0.601661 1.12228 0.86201 0.861934C1.12236 0.601584 1.54447 0.601584 1.80482 0.861934L5.33342 4.39053L5.33341 2C5.33341 1.63182 5.63189 1.33334 6.00008 1.33334C6.36827 1.33334 6.66675 1.63181 6.66675 2V6C6.66675 6.3682 6.36827 6.66667 6.00008 6.66667L2.00008 6.66667Z" fill="currentColor"/>
                          <path d="M14.0001 9.33334C14.3683 9.33334 14.6667 9.63182 14.6667 10C14.6667 10.3682 14.3683 10.6667 14.0001 10.6667H11.6096L15.1382 14.1953C15.3985 14.4556 15.3985 14.8777 15.1382 15.1381C14.8778 15.3984 14.4557 15.3984 14.1953 15.1381L10.6667 11.6095V14C10.6667 14.3682 10.3683 14.6667 10.0001 14.6667C9.63189 14.6667 9.33341 14.3682 9.33341 14V10C9.33341 9.63182 9.63189 9.33334 10.0001 9.33334H14.0001Z" fill="currentColor"/>
                        </svg>
                      </button>
                    )}

                    {/* Content */}
                    <div className={`flex-1 flex flex-col items-center justify-center transition-all duration-500 ease-out ${isSelected ? 'gap-2' : 'gap-1'}`}>
                      {plan.isCustom ? (
                        <div className="flex flex-col items-center justify-center">
                          <div className={`font-pingfang font-medium transition-all duration-500 ease-out ${
                            isSelected ? 'text-title-2 text-text-title' : 'text-title-2 text-text-title'
                          }`}>
                            自定义
                          </div>
                          <div className={`font-pingfang font-regular text-center transition-all duration-500 ease-out ${
                            isSelected ? 'text-body-2 text-text-caption' : 'text-body-2 text-text-placeholder'
                          }`}>
                            {plan.description}
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center transition-all duration-500 ease-out gap-2">
                          <div className="flex gap-1 items-baseline justify-center text-text-title transition-all duration-500 ease-out">
                            <div className={`font-roboto font-medium transition-all duration-500 ease-out transform ${
                              isSelected ? 'text-[36px] leading-none' : 'text-number-large leading-none'
                            }`} style={{
                              transformOrigin: 'center center'
                            }}>
                              {plan.amount}
                            </div>
                            <div className={`font-pingfang font-medium transition-all duration-500 ease-out transform ${
                              isSelected ? 'text-title-2 leading-[30px]' : 'text-title-3 leading-7'
                            }`} style={{
                              transformOrigin: 'center center'
                            }}>
                              {plan.unit}
                            </div>
                          </div>
                          <div className={`font-pingfang font-regular text-center transition-all duration-500 ease-out ${
                            isSelected ? 'text-[14px] leading-5 text-text-caption' : 'text-body-2 text-text-placeholder'
                          }`}>
                            {plan.description}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Confirm Button - only show when expanded */}
                    {isSelected && (
                      <button
                        onClick={handleConfirm}
                        className="w-full bg-primary-fill-default text-primary-on-fill py-3 px-6
                                   rounded-lg font-pingfang font-regular text-title-5
                                   hover:opacity-90 transition-all duration-300 ease-out
                                   animate-in fade-in-0 slide-in-from-bottom-2"
                      >
                        立即扩容
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Bottom Text - Only show when card is selected, positioned absolutely */}
        {selectedPlan !== null && (
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-text-caption text-body-2 font-pingfang font-regular text-center whitespace-nowrap">
            扩容将消耗租户已购买的行数用量
          </div>
        )}
      </div>
    </div>
  );
}