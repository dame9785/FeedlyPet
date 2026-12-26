'use client';

import { useState } from 'react';

import Button from '../ui/Button';
import Modal from '../modals/AddFeedModal';
import FeedingForm from '../forms/feed/FeedingForm';
import { PetOption } from '@/types/pet/pet';

type Props = {
  pets: PetOption[];
};

export default function AddPetFeedingButton({ pets }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  return (
    <>
      <Button variant="primary" size="s" onClick={handleOpen}>
        Lägg till mat
      </Button>

      <Modal isOpen={isOpen} onClose={handleClose} title="Add food intake">
        <FeedingForm pets={pets} />
      </Modal>
    </>
  );
}
