'use client';

import { useState } from 'react';

import Button from '@/components/ui/Button';
import Modal from '@/components/modals/AddFeedModal';
import FeedingForm from '@/components/forms/feed/FeedingForm';

type Props = {
  petId: string;
  feedingLog: {
    id: string;
    foodName: string | null;
    amountGrams: number;
    fedAt: Date | string;
    notes: string | null;
  };
};

export default function EditPetFeedingButton({ petId, feedingLog }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  const handleSuccess = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Button variant="secondary" size="s" onClick={handleOpen}>
        Edit
      </Button>

      <Modal isOpen={isOpen} onClose={handleClose} title="Edit food intake">
        <FeedingForm
          mode="edit"
          petId={petId}
          selectedDate={new Date(feedingLog.fedAt).toISOString().split('T')[0]}
          feedingLogId={feedingLog.id}
          initialValues={{
            foodName: feedingLog.foodName,
            amountGrams: feedingLog.amountGrams,
            fedAt: feedingLog.fedAt,
            notes: feedingLog.notes,
          }}
          onSuccess={handleSuccess}
        />
      </Modal>
    </>
  );
}
