import React from 'react';
import getUserRecord from '@/app/actions/getUserRecord';
import getBestWorstExpense from '@/app/actions/getBestWorstExpense';

const ExpenseStats = async () => {
  try {
    // Fetch both average and range data
    const [userRecordResult, rangeResult] = await Promise.all([
      getUserRecord(),
      getBestWorstExpense(),
    ]);

    const { record, daysWithRecords } = userRecordResult;
    const { bestExpense, worstExpense } = rangeResult;

    // Calculate average expense
    const validRecord = record || 0;
    const validDays =
      daysWithRecords && daysWithRecords > 0 ? daysWithRecords : 1;
    const averageExpense = validRecord / validDays;

    return (
      <div className='bg-background/80 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-xl border border-border/30 hover:shadow-2xl transition-shadow duration-200'>
        <div className='flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6'>
          <div className='w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg'>
            <span className='text-primary-foreground text-sm sm:text-lg'>📊</span>
          </div>
          <div>
            <h3 className='text-lg sm:text-xl font-bold text-foreground'>
              Expense Statistics
            </h3>
            <p className='text-xs text-muted-foreground mt-0.5'>
              Your spending insights and ranges
            </p>
          </div>
        </div>

        <div className='space-y-3 sm:space-y-4'>
          {/* Average Daily Spending */}
          <div className='bg-gradient-to-br from-background/50 to-muted/30 rounded-xl p-3 sm:p-4 border border-border/30'>
            <div className='text-center'>
              <p className='text-xs font-medium text-muted-foreground mb-2 tracking-wide uppercase'>
                Average Daily Spending
              </p>
              <div className='text-2xl sm:text-3xl font-bold text-foreground mb-2'>
                ₹{averageExpense.toFixed(2)}
              </div>
              <div className='inline-flex items-center gap-2 bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium'>
                <span className='w-1.5 h-1.5 bg-primary rounded-full'></span>
                Based on {validDays} days with expenses
              </div>
            </div>
          </div>

          {/* Expense Range */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3'>
            {/* Highest Expense */}
            <div className='bg-destructive/5 backdrop-blur-sm p-3 sm:p-4 rounded-xl border-l-4 border-destructive hover:bg-destructive/10 transition-colors'>
              <div className='flex items-center gap-2'>
                <div className='w-6 h-6 bg-destructive/10 rounded-xl flex items-center justify-center flex-shrink-0'>
                  <span className='text-sm leading-none text-destructive font-bold'>
                    ↑
                  </span>
                </div>
                <div className='flex-1'>
                  <h4 className='font-bold text-foreground text-xs mb-0.5'>
                    Highest
                  </h4>
                  <p className='text-lg font-bold text-destructive'>
                    {bestExpense !== undefined ? `₹${bestExpense}` : 'No data'}
                  </p>
                </div>
              </div>
            </div>

            {/* Lowest Expense */}
            <div className='bg-primary/5 backdrop-blur-sm p-3 sm:p-4 rounded-xl border-l-4 border-primary hover:bg-primary/10 transition-colors'>
              <div className='flex items-center gap-2'>
                <div className='w-6 h-6 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0'>
                  <span className='text-sm leading-none text-primary font-bold'>
                    ↓
                  </span>
                </div>
                <div className='flex-1'>
                  <h4 className='font-bold text-foreground text-xs mb-0.5'>
                    Lowest
                  </h4>
                  <p className='text-lg font-bold text-primary'>
                    {worstExpense !== undefined
                      ? `₹${worstExpense}`
                      : 'No data'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error fetching expense statistics:', error);
    return (
      <div className='bg-background/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-border/30 hover:shadow-2xl transition-shadow duration-200'>
        <div className='flex items-center gap-3 mb-6'>
          <div className='w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg'>
            <span className='text-primary-foreground text-xl'>📊</span>
          </div>
          <div>
            <h3 className='text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>
              Expense Statistics
            </h3>
            <p className='text-sm text-muted-foreground mt-1'>
              Your spending insights and ranges
            </p>
          </div>
        </div>
        <div className='bg-destructive/10 backdrop-blur-sm p-6 rounded-xl border-l-4 border-destructive'>
          <div className='flex items-center gap-3 mb-2'>
            <div className='w-8 h-8 bg-destructive/20 rounded-full flex items-center justify-center'>
              <span className='text-destructive text-lg'>⚠️</span>
            </div>
            <p className='text-destructive font-semibold'>
              Unable to load expense statistics
            </p>
          </div>
          <p className='text-destructive/80 text-sm ml-11'>
            Please try again later
          </p>
        </div>
      </div>
    );
  }
};

export default ExpenseStats;
