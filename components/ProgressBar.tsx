import Tag from './Tag';

interface ProgressBarProps {
  current: number;
  total: number;
  percentage: number;
  selectedAmount?: number;
}

export default function ProgressBar({ current, total, percentage, selectedAmount }: ProgressBarProps) {
  return (
    <div className="flex flex-col gap-1.5 items-center justify-start w-full">
      <div className="h-2 w-[600px] relative">
        <div className="absolute left-0 top-0 w-full h-1.5 bg-neutral-300 rounded-s" />
        <div
          className={`absolute left-0 top-0 h-1.5 rounded-s transition-all duration-500 ease-out ${
            selectedAmount ? 'bg-info-400' : 'bg-warning-350'
          }`}
          style={{ width: `${selectedAmount ? 15 : percentage}%` }}
        />
      </div>
      <div className="flex items-center justify-between w-[600px]">
        <div className="flex gap-3 items-center">
          <div className="flex gap-1 items-center">
            <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ease-out ${
              selectedAmount ? 'bg-info-400' : 'bg-warning-350'
            }`} />
            <span className="font-pingfang text-body-2 text-text-caption font-regular">
              使用中 <span className="font-roboto font-normal">{current}</span> 万行
            </span>
            <Tag>含限免</Tag>
          </div>
          <div className="flex gap-1 items-center">
            <div className="w-1.5 h-1.5 bg-neutral-300 rounded-full" />
            <span className="font-pingfang text-body-2 text-text-caption font-regular">
              剩余 <span className={`font-roboto font-normal transition-all duration-500 ease-out ${
                selectedAmount ? 'text-text-caption' : 'text-text-caption'
              }`}>
                {selectedAmount ? '10.18' : '0.18'}
              </span> 万行
            </span>
          </div>
        </div>
        <div className={`text-title-3 font-roboto font-medium transition-all duration-500 ease-out ${
          selectedAmount ? 'text-info-400' : 'text-warning-350'
        }`}>
          {selectedAmount ? '15%' : `${percentage}%`}
        </div>
      </div>
    </div>
  );
}