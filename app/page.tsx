'use client';

import { useState } from 'react';
import ExpansionModal from '../components/ExpansionModal';

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handlePlanSelect = (amount: number) => {
    setSelectedAmount(amount);
    console.log('选择的扩容方案:', amount, '万行');
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-6 text-text-title">
          行数扩容演示
        </h1>

        <div className="space-y-4">
          <div className="text-center">
            <p className="text-text-caption mb-4">
              当前使用: <span className="font-semibold">1.82万行</span> / 2万行
            </p>
            <div className="w-full bg-neutral-300 rounded-full h-2 mb-4">
              <div
                className="bg-warning-350 h-2 rounded-full"
                style={{ width: '92%' }}
              ></div>
            </div>
          </div>

          <button
            onClick={handleOpenModal}
            className="w-full bg-primary-fill-default text-primary-on-fill py-3 px-6
                       rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            打开扩容选择
          </button>

          {selectedAmount && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800">
                已选择: {selectedAmount === 0 ? '自定义' : `${selectedAmount}万行`} 扩容方案
              </p>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <ExpansionModal
          onClose={handleCloseModal}
          onSelect={handlePlanSelect}
        />
      )}
    </main>
  );
}