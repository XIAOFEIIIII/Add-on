interface PlanCardProps {
  amount: number;
  unit: string;
  description: string;
  isSelected?: boolean;
  isCustom?: boolean;
}

export default function PlanCard({
  amount,
  unit,
  description,
  isSelected = false,
  isCustom = false
}: PlanCardProps) {
  return (
    <div
      className={`
        box-border flex flex-col gap-1 items-center justify-center
        px-6 py-4 rounded-lg w-[189px] h-[130px]
        ${isSelected ? 'bg-primary-fill-default text-primary-on-fill' : 'bg-bg-body-overlay'}
        hover:opacity-80 transition-opacity
      `}
    >
      {isCustom ? (
        <div className="flex flex-col items-center justify-center">
          <div className={`text-title-2 font-pingfang font-medium ${isSelected ? 'text-primary-on-fill' : 'text-text-title'}`}>
            自定义
          </div>
          <div className={`text-body-2 font-pingfang font-regular text-center ${isSelected ? 'text-primary-on-fill' : 'text-text-placeholder'}`}>
            {description}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center">
          <div className={`flex gap-1 items-baseline justify-center ${isSelected ? 'text-primary-on-fill' : 'text-text-title'}`}>
            <div className="text-number-large font-roboto font-medium leading-none">
              {amount}
            </div>
            <div className="text-title-3 font-pingfang font-medium leading-7">
              {unit}
            </div>
          </div>
          <div className={`text-body-2 font-pingfang font-regular text-center ${isSelected ? 'text-primary-on-fill' : 'text-text-placeholder'}`}>
            {description}
          </div>
        </div>
      )}
    </div>
  );
}