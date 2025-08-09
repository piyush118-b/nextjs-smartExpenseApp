'use client';
import { useState } from 'react';
import { Record } from '@/types/Record';
import deleteRecord from '@/app/actions/deleteRecord';

// Helper function to get category emoji
const getCategoryEmoji = (category: string) => {
  switch (category) {
    case 'Food':
      return '🍔';
    case 'Transportation':
      return '🚗';
    case 'Shopping':
      return '🛒';
    case 'Entertainment':
      return '🎬';
    case 'Bills':
      return '💡';
    case 'Healthcare':
      return '🏥';
    default:
      return '📦';
  }
};

const RecordItem = ({ record }: { record: Record }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleDeleteRecord = async (recordId: string) => {
    setIsLoading(true); // Show loading spinner
    await deleteRecord(recordId); // Perform delete operation
    setIsLoading(false); // Hide loading spinner
  };

  // Determine border color based on expense amount
  const getBorderColor = (amount: number) => {
    if (amount > 100) return 'border-destructive'; // High expense
    if (amount > 50) return 'border-warning'; // Medium expense
    return 'border-primary'; // Low expense
  };

  return (
    <li
      className={`bg-background/60 backdrop-blur-sm p-4 sm:p-6 rounded-xl shadow-lg border border-border/30 border-l-4 ${getBorderColor(
        record?.amount
      )} hover:bg-accent/10 relative min-h-[120px] sm:min-h-[140px] flex flex-col justify-between overflow-visible group transition-colors duration-200`}
    >
      {/* Delete button positioned absolutely in top-right corner */}
      <button
        onClick={() => handleDeleteRecord(record.id)}
        className={`absolute -top-2 -right-2 bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-full w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center shadow-lg hover:shadow-xl border-2 border-background backdrop-blur-sm transform hover:scale-110 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 ${
          isLoading ? 'cursor-not-allowed scale-100' : ''
        }`}
        aria-label='Delete record'
        disabled={isLoading} // Disable button while loading
        title='Delete expense record'
      >
        {isLoading ? (
          <div className='w-3 h-3 border border-foreground/30 border-t-foreground rounded-full animate-spin'></div>
        ) : (
          <svg
            className='w-3 h-3 sm:w-4 sm:h-4'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M6 18L18 6M6 6l12 12'
            />
          </svg>
        )}
      </button>

      {/* Content area with proper spacing */}
      <div className='flex-1 flex flex-col justify-between'>
        <div className='space-y-2 sm:space-y-3'>
          <div className='flex items-center justify-between'>
            <span className='text-xs font-medium text-muted-foreground tracking-wide uppercase'>
              {new Date(record?.date).toLocaleDateString()}
            </span>
            <span className='text-lg sm:text-xl font-bold text-foreground'>
              ₹{record?.amount.toFixed(2)}
            </span>
          </div>

          <div className='flex items-center gap-2'>
            <span className='text-base sm:text-lg'>
              {getCategoryEmoji(record?.category)}
            </span>
            <span className='text-sm font-medium text-foreground'>
              {record?.category}
            </span>
          </div>
        </div>

        <div className='text-xs sm:text-sm text-muted-foreground/90 mt-2'>
          <p className='truncate break-words line-clamp-2'>{record?.text}</p>
        </div>
      </div>
    </li>
  );
};

export default RecordItem;
