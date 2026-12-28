'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

import Button from '@/components/ui/Button';
import Modal from '@/components/modals/AddFeedModal';

import { deleteFeedingLogAction } from '@/actions/feeding.actions';

import handleFormError from '@/utils/handleFormError';
import handleFormSuccess from '@/utils/handleFormSuccess';

type Props = {
  feedingLogId: string;
};

export default function DeletePetFeedingButton({ feedingLogId }: Props) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleClose = () => {
    if (!isDeleting) {
      setIsOpen(false);
    }
  };

  const handleDelete = async () => {
    if (isDeleting) return;

    setIsDeleting(true);

    try {
      const result = await deleteFeedingLogAction(feedingLogId);

      if (!result.success) {
        switch (result.error.code) {
          case 'UNAUTHORIZED':
            handleFormError('Unauthorized', 'Please log in again.');
            break;

          case 'NOT_FOUND':
            handleFormError('Not found', 'The feeding log could not be found.');
            break;

          default:
            handleFormError('Something went wrong', result.error.message);
        }

        return;
      }

      handleFormSuccess('Feeding deleted successfully', '');

      setIsOpen(false);
      router.refresh();
    } catch (error: unknown) {
      console.error('Delete feeding log error:', error);

      handleFormError('Something went wrong', 'Please try again later.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Button variant="secondary" size="s" onClick={() => setIsOpen(true)}>
        <Trash2 size={16} />
      </Button>

      <Modal isOpen={isOpen} onClose={handleClose} title="Delete feeding">
        <div className="flex flex-col gap-5">
          <p className="text-text-secondary text-sm">Are you sure you want to delete this feeding record? This action cannot be undone.</p>

          <div className="flex justify-end gap-3">
            <Button variant="secondary" size="s" onClick={handleClose} disabled={isDeleting}>
              Cancel
            </Button>

            <Button variant="primary" size="s" onClick={handleDelete} disabled={isDeleting}>
              {isDeleting ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
