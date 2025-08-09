import AddNewRecord from '@/components/AddNewRecord';
import AIInsights from '@/components/AIInsights';
import ExpenseStats from '@/components/ExpenseStats';
import Guest from '@/components/Guest';
import RecordChart from '@/components/RecordChart';
import RecordHistory from '@/components/RecordHistory';
import { currentUser } from '@clerk/nextjs/server';

export default async function HomePage() {
  const user = await currentUser();
  if (!user) {
    return <Guest />;
  }
  return (
    <main className='bg-background text-foreground font-sans min-h-screen transition-colors duration-300'>
      {/* Mobile-optimized container with responsive padding */}
      <div className='max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6 lg:py-8'>
        {/* Mobile-first responsive grid */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6'>
          {/* Left Column - Stacked on mobile */}
          <div className='space-y-4 sm:space-y-6'>
            {/* Welcome section with improved mobile layout */}
            <div className='glass p-4 sm:p-6 lg:p-8 rounded-2xl shadow-xl border border-border/50 hover:shadow-2xl flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 transition-all duration-300'>
              {/* User Image - responsive sizing */}
              <div className='relative flex-shrink-0'>
                <img
                  src={user.imageUrl}
                  alt={`${user.firstName}'s profile`}
                  className='w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-card shadow-lg'
                />
                <div className='absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-primary to-accent rounded-full border-2 border-card flex items-center justify-center'>
                  <span className='text-primary-foreground text-xs'>✓</span>
                </div>
              </div>

              {/* User Details - responsive text and layout */}
              <div className='flex-1 text-center sm:text-left'>
                <div className='flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start gap-2 sm:gap-3 mb-3'>
                  <div className='w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg'>
                    <span className='text-primary-foreground text-sm sm:text-lg'>👋</span>
                  </div>
                  <h2 className='text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-foreground'>
                    Welcome Back, {user.firstName}!
                  </h2>
                </div>
                <p className='text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 max-w-md mx-auto sm:mx-0'>
                  Here's a quick overview of your recent expense activity.
                  Track your spending, analyze patterns, and manage your budget
                  efficiently!
                </p>
                {/* Mobile-optimized badge grid */}
                <div className='flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center sm:justify-start'>
                  <div className='glass px-3 py-2 rounded-xl flex items-center gap-2 justify-center sm:justify-start border border-border/50'>
                    <div className='w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0'>
                      <span className='text-primary-foreground text-xs'>📅</span>
                    </div>
                    <div className='text-center sm:text-left'>
                      <span className='text-xs font-medium text-muted-foreground/80 block'>
                        Joined
                      </span>
                      <span className='text-sm font-semibold text-foreground'>
                        {new Date(user.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className='glass px-3 py-2 rounded-xl flex items-center gap-2 justify-center sm:justify-start border border-border/50'>
                    <div className='w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0'>
                      <span className='text-primary-foreground text-xs'>⚡</span>
                    </div>
                    <div className='text-center sm:text-left'>
                      <span className='text-xs font-medium text-muted-foreground/80 block'>
                        Last Active
                      </span>
                      <span className='text-sm font-semibold text-foreground'>
                        {user.lastActiveAt
                          ? new Date(user.lastActiveAt).toLocaleDateString()
                          : 'Today'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Add New Expense */}
            <AddNewRecord />
          </div>

          {/* Right Column - Stacked below on mobile */}
          <div className='space-y-4 sm:space-y-6'>
            {/* Expense Analytics */}
            <RecordChart />
            <ExpenseStats />
          </div>
        </div>

        {/* Full-width sections below - mobile-friendly spacing */}
        <div className='mt-6 sm:mt-8 space-y-4 sm:space-y-6'>
          <AIInsights />
          <RecordHistory />
        </div>
      </div>
    </main>
  );
}
