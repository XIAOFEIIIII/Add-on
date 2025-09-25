interface ExpandedPlanCardProps {
  amount: number;
  unit: string;
  description: string;
  isCustom?: boolean;
  onClose?: () => void;
  onConfirm?: () => void;
}

export default function ExpandedPlanCard({
  amount,
  unit,
  description,
  isCustom = false,
  onClose,
  onConfirm
}: ExpandedPlanCardProps) {
  return (
    <div className="bg-primary-50 border border-primary-fill-default box-border flex flex-col items-center justify-start
                    p-6 rounded-xl w-[229px] h-[240px] relative shadow-lg">
      {/* Minimize Button */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center
                   text-text-caption hover:text-text-title transition-colors"
        aria-label="取消选择"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M2.00008 6.66667C1.63189 6.66667 1.33342 6.36819 1.33342 6.00001C1.33342 5.63182 1.63189 5.33334 2.00008 5.33334L4.39061 5.33334L0.86201 1.80474C0.601661 1.54439 0.601661 1.12228 0.86201 0.861934C1.12236 0.601584 1.54447 0.601584 1.80482 0.861934L5.33342 4.39053L5.33341 2C5.33341 1.63182 5.63189 1.33334 6.00008 1.33334C6.36827 1.33334 6.66675 1.63181 6.66675 2V6C6.66675 6.3682 6.36827 6.66667 6.00008 6.66667L2.00008 6.66667Z" fill="currentColor"/>
          <path d="M14.0001 9.33334C14.3683 9.33334 14.6667 9.63182 14.6667 10C14.6667 10.3682 14.3683 10.6667 14.0001 10.6667H11.6096L15.1382 14.1953C15.3985 14.4556 15.3985 14.8777 15.1382 15.1381C14.8778 15.3984 14.4557 15.3984 14.1953 15.1381L10.6667 11.6095V14C10.6667 14.3682 10.3683 14.6667 10.0001 14.6667C9.63189 14.6667 9.33341 14.3682 9.33341 14V10C9.33341 9.63182 9.63189 9.33334 10.0001 9.33334H14.0001Z" fill="currentColor"/>
        </svg>
      </button>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-2">
        {isCustom ? (
          <div className="flex flex-col items-center justify-center">
            <div className="text-title-2 font-pingfang font-medium text-text-title">
              自定义
            </div>
            <div className="text-body-2 font-pingfang font-regular text-text-caption text-center">
              {description}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="flex gap-1 items-baseline justify-center text-text-title">
              <div className="text-[36px] font-roboto font-medium leading-none">
                {amount}
              </div>
              <div className="text-title-2 font-pingfang font-medium leading-[30px]">
                {unit}
              </div>
            </div>
            <div className="text-[14px] font-pingfang font-regular text-text-caption text-center leading-5">
              {description}
            </div>
          </div>
        )}
      </div>

      {/* Confirm Button */}
      <button
        onClick={onConfirm}
        className="w-full bg-primary-fill-default text-primary-on-fill py-3 px-6
                   rounded-lg font-pingfang font-medium text-[16px] leading-6
                   hover:opacity-90 transition-opacity"
      >
        立即扩容
      </button>
    </div>
  );
}