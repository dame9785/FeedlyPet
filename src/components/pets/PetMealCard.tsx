import type { FeedingLog } from '@/generated/prisma/client';

import EditPetFeedingButton from '@/components/feed/EditPetFeedingButton';
import DeletePetFeedingButton from '@/components/feed/DeletePetFeedingButton';

type Props = {
  meals: FeedingLog[];
  petId: string;
};

export default function PetMealCard({ meals, petId }: Props) {
  return (
    <div className="border-border mt-5 border-t pt-5">
      <div className="flex flex-col gap-3">
        {meals.map((meal, index) => (
          <div key={meal.id} className="bg-surface-elevated border-border flex items-center justify-between gap-3 rounded-xl border px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="text-text-secondary text-base font-semibold">Meal {index + 1}</span>

              <span className="text-primary text-base font-bold tabular-nums">
                {new Intl.DateTimeFormat('en-GB', {
                  timeStyle: 'short',
                  timeZone: 'Europe/Stockholm',
                }).format(meal.fedAt)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <EditPetFeedingButton petId={petId} feedingLog={meal} />

              <DeletePetFeedingButton feedingLogId={meal.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
