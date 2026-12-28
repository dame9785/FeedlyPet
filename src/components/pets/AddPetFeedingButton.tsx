'use client';

import { useState } from 'react';

import Button from '../ui/Button';
import Modal from '../modals/AddFeedModal';
import FeedingForm from '../forms/feed/FeedingForm';

type Props = {
  petId: string;
  selectedDate: string;
};

export default function AddPetFeedingButton({ petId, selectedDate }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  const handleSuccess = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Button variant="primary" size="s" onClick={handleOpen}>
        Lägg till mat
      </Button>

      <Modal isOpen={isOpen} onClose={handleClose} title="Add food intake">
        <FeedingForm petId={petId} selectedDate={selectedDate} onSuccess={handleSuccess} />
      </Modal>
    </>
  );
}
