'use client';

import { useMemo, useRef, useState } from 'react';
import type { FeedingLog } from '@/generated/prisma/client';
import { CalendarDays } from 'lucide-react';

import PetMealCard from './PetMealCard';

import AddPetFeedingButton from '@/components/pets/AddPetFeedingButton';

type Props = {
  feedingLogs: FeedingLog[];
  initialDate: string;
  petId: string;
};

const dateKeyFormatter = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Stockholm',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'long',
  timeZone: 'Europe/Stockholm',
});

export default function PetFeedingHistory({ feedingLogs, initialDate, petId }: Props) {
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const dateInputRef = useRef<HTMLInputElement>(null);

  // Get meals for selected date
  const selectedMeals = useMemo(() => feedingLogs.filter((meal) => dateKeyFormatter.format(meal.fedAt) === selectedDate).sort((a, b) => a.fedAt.getTime() - b.fedAt.getTime()), [feedingLogs, selectedDate]);

  // Calculate daily total
  const dailyTotal = useMemo(() => selectedMeals.reduce((total, meal) => total + meal.amountGrams, 0), [selectedMeals]);

  // Format selected date
  const formattedDate = selectedDate ? dateFormatter.format(new Date(`${selectedDate}T12:00:00`)) : '';

  const openDatePicker = () => {
    const input = dateInputRef.current;

    if (!input) return;

    if (typeof input.showPicker === 'function') {
      input.showPicker();
    } else {
      input.focus();
      input.click();
    }
  };

  return (
    <div className="space-y-5">
      {/* Date selector */}
      <div className="border-border bg-surface flex items-center justify-between gap-4 rounded-2xl border p-5">
        <div>
          <p className="text-text-secondary text-sm">Selected day</p>
          <h2 className="text-lg font-semibold">{formattedDate}</h2>
        </div>

        <div className="flex items-center gap-3">
          <AddPetFeedingButton petId={petId} selectedDate={selectedDate} />

          <div className="relative">
            <input ref={dateInputRef} type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} aria-label="Choose feeding log date" className="sr-only" />

            <button type="button" onClick={openDatePicker} className="border-border bg-surface-elevated hover:border-primary flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 transition-colors">
              <CalendarDays className="text-primary size-5" />
              <span className="text-sm font-medium">Choose date</span>
            </button>
          </div>
        </div>
      </div>

      {/* Daily summary */}
      <div className="border-border bg-surface rounded-2xl border p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Feeding history</h3>

            <p className="text-text-secondary mt-1 text-sm">
              {selectedMeals.length} {selectedMeals.length === 1 ? 'meal' : 'meals'} recorded
            </p>
          </div>

          <div className="text-right">
            <p className="text-primary text-lg font-bold tabular-nums">{dailyTotal} g</p>

            <p className="text-text-secondary text-sm">Daily total</p>
          </div>
        </div>

        {selectedMeals.length > 0 ? (
          <PetMealCard meals={selectedMeals} petId={petId} />
        ) : (
          <div className="border-border mt-5 border-t py-8 text-center">
            <p className="font-medium">No meals recorded</p>

            <p className="text-text-secondary mt-2 text-sm">There are no feeding records for this day.</p>
          </div>
        )}
      </div>
    </div>
  );
}
