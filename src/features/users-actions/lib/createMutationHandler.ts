import { toast } from 'sonner';

import { clearSelection } from '@features/user-selection';
import { AppDispatch } from '@shared/store/store';

interface Options {
  successMessage: string;
  errorMessage: string;
  clearUserSelection?: boolean;
}

export function createMutationHandler({
  successMessage,
  errorMessage,
  clearUserSelection = true,
}: Options) {
  return async (
    _: unknown,
    {
      dispatch,
      queryFulfilled,
    }: { dispatch: AppDispatch; queryFulfilled: Promise<unknown> },
  ) => {
    try {
      await queryFulfilled;
      if (clearUserSelection) {
        dispatch(clearSelection());
      }
      toast.success(successMessage);
    } catch {
      toast.error(errorMessage);
    }
  };
}
