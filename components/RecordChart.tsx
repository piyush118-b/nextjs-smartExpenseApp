import getRecords from '@/app/actions/getRecords';
import BarChart from './BarChart'; // Ensure BarChart.tsx or BarChart.jsx exists in the same directory

const RecordChart = async () => {
  const { records, error } = await getRecords();

  if (error) {
    return (
      <div className='bg-background/80 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-xl border border-border/30 hover:shadow-2xl transition-shadow duration-200'>
        <div className='flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6'>
          <div className='w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg'>
            <span className='text-primary-foreground text-sm sm:text-lg'>📊</span>
          </div>
          <div>
            <h3 className='text-lg sm:text-xl font-bold text-foreground'>
              Expense Chart
            </h3>
            <p className='text-xs text-muted-foreground mt-0.5'>
              Visual representation of your spending
            </p>
          </div>
        </div>
        <div className='bg-destructive/10 backdrop-blur-sm p-3 sm:p-4 rounded-xl border-l-4 border-destructive'>
          <div className='flex items-center gap-2 mb-2'>
            <div className='w-6 h-6 bg-destructive/20 rounded-full flex items-center justify-center'>
              <span className='text-destructive text-sm'>⚠️</span>
            </div>
            <p className='text-destructive font-semibold text-sm'>
              Error loading chart data
            </p>
          </div>
          <p className='text-destructive/80 text-xs ml-8'>{error}</p>
        </div>
      </div>
    );
  }

  if (!records || records.length === 0) {
    return (
      <div className='bg-background/80 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-xl border border-border/30 hover:shadow-2xl transition-shadow duration-200'>
        <div className='flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6'>
          <div className='w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg'>
            <span className='text-primary-foreground text-sm sm:text-lg'>📊</span>
          </div>
          <div>
            <h3 className='text-lg sm:text-xl font-bold text-foreground'>
              Expense Chart
            </h3>
            <p className='text-xs text-muted-foreground mt-0.5'>
              Visual representation of your spending
            </p>
          </div>
        </div>
        <div className='text-center py-6 sm:py-8'>
          <div className='w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-muted/30 to-muted/50 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg'>
            <span className='text-2xl sm:text-3xl text-muted-foreground/70'>📈</span>
          </div>
          <h4 className='text-base sm:text-lg font-bold text-foreground mb-2'>
            No Data to Display
          </h4>
          <p className='text-muted-foreground/80 max-w-md mx-auto leading-relaxed text-sm'>
            Start tracking your expenses to see your spending patterns
            visualized in this chart.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className='bg-background/80 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-xl border border-border/30 hover:shadow-2xl transition-shadow duration-200'>
      <div className='flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6'>
        <div className='w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg'>
          <span className='text-primary-foreground text-sm sm:text-lg'>📊</span>
        </div>
        <div>
          <h3 className='text-lg sm:text-xl font-bold text-foreground'>
            Expense Chart
          </h3>
          <p className='text-xs text-muted-foreground mt-0.5'>
            Visual representation of your spending
          </p>
        </div>
      </div>
      <div className='overflow-x-auto'>
        <BarChart
          records={records.map((record) => ({
            ...record,
            date: String(record.date),
          }))}
        />
      </div>
    </div>
  );
};

export default RecordChart;
