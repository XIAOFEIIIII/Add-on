interface TagProps {
  children: React.ReactNode;
}

export default function Tag({ children }: TagProps) {
  return (
    <span className="bg-orange-100 text-tag-orange-text px-1 py-0.5 rounded text-[10px] font-pingfang font-medium leading-none">
      {children}
    </span>
  );
}