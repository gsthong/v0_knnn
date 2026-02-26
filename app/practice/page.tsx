import { RootLayout } from '@/components/layout/RootLayout';
import { IDEWorkspace } from '@/components/practice/IDEWorkspace';
import { MOCK_PROBLEMS } from '@/lib/constants';

export default function PracticePage() {
  // Use the first problem (Two Sum)
  const problem = MOCK_PROBLEMS[0];

  return (
    <RootLayout>
      <div className="h-full w-full bg-background overflow-hidden">
        <IDEWorkspace problem={problem} />
      </div>
    </RootLayout>
  );
}
